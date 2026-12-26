"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import type { ElementName, FengShuiAnnualPalace, FengShuiProfile } from "@/lib/types";
import {
  calculateDailyShichenSchedule,
  calculateLiveQimenBoard,
} from "@/lib/engines/qimenLiveEngine";
import { lookupQimen81Pattern } from "@/lib/data/qimen81PatternsDB";
import {
  PERIOD9_24_MOUNTAIN_DB,
  buildSixRoomFengShuiGuide,
  calculateMonthlyFlyingStar,
  evaluateAnnualMonthlyCombo,
  evaluateFengShuiDegree,
  evaluateLuopanMasterVerdict,
  type Direction8,
} from "@/lib/data/fengShuiXuanKongDB";
import { XuanKongBaZhaiCard } from "@/components/panels/fengshui/XuanKongBaZhaiCard";
import {
  DIRECTION_TO_DEG,
  SHICHEN_SAMPLE_HOURS,
  circularMedianDeg,
  getMountainFromHeading,
  normDeg,
  shortestDeltaDeg,
  type CompassModalTab,
  type DeviceOrientationConstructorWithPermission,
  type DeviceOrientationEventiOS,
  type GridMode,
  type InsightTab,
  type LuopanLayerMode,
  type RotationMode,
  type SensorMode,
} from "@/components/panels/fengshui/luopanGeometry";
import { LuopanCompassDial } from "@/components/panels/fengshui/LuopanCompassDial";
import { LuopanInsightTabs } from "@/components/panels/fengshui/LuopanInsightTabs";
import { LuopanSensorModal } from "@/components/panels/fengshui/LuopanSensorModal";
import {
  Ban,
  BedDouble,
  Briefcase,
  HelpCircle,
  LocateFixed,
  Lock,
  Navigation,
  RotateCcw,
  Unlock,
} from "lucide-react";

export { DIRECTION_TO_DEG };

const SSR_FALLBACK_DATE = new Date(2026, 11, 6, 10, 30, 0);

export function FengShuiLuopan({
  fengShui,
  selectedDirection,
  onSelectDirection,
  xiYong = [],
  jiShen = [],
}: {
  fengShui: FengShuiProfile;
  selectedDirection: FengShuiAnnualPalace["direction"];
  onSelectDirection: (dir: FengShuiAnnualPalace["direction"]) => void;
  xiYong?: ElementName[];
  jiShen?: ElementName[];
}) {
  const initialDeg = DIRECTION_TO_DEG[selectedDirection] ?? 135;
  const [heading, setHeading] = useState<number>(initialDeg);
  const [visualDeg, setVisualDeg] = useState<number>(initialDeg);
  const [sensorMode, setSensorMode] = useState<SensorMode>("initializing");
  const [hasLiveSignal, setHasLiveSignal] = useState(false);
  const autoStartRef = useRef(true);
  const [compassAccuracy, setCompassAccuracy] = useState<number | null>(null);
  const [tiltState, setTiltState] = useState<{ x: number; y: number; isLevel: boolean }>({
    x: 0,
    y: 0,
    isLevel: true,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [lockFlashActive, setLockFlashActive] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [layerMode, setLayerMode] = useState<LuopanLayerMode>("hybrid");
  const [rotationMode, setRotationMode] = useState<RotationMode>("needle");
  const [insightTab, setInsightTab] = useState<InsightTab>("detail");
  const [gridMode, setGridMode] = useState<GridMode>("qimen");
  const [showCompassModal, setShowCompassModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [isStageVisible, setIsStageVisible] = useState(true);
  const [hudPulseKey, setHudPulseKey] = useState(0);
  const [turnPopoverVisible, setTurnPopoverVisible] = useState(false);
  const hasMountedDirRef = useRef(false);
  const turnPopoverTimerRef = useRef<number | null>(null);
  const [modalTab, setModalTab] = useState<CompassModalTab>("sensor");
  const [mounted, setMounted] = useState(false);

  const [nowDate, setNowDate] = useState<Date>(SSR_FALLBACK_DATE);
  const [selectedShichenIdx, setSelectedShichenIdx] = useState<number | null>(null);

  const stageSectionRef = useRef<HTMLDivElement | null>(null);
  const dialRef = useRef<HTMLDivElement | null>(null);
  const svgDialRef = useRef<SVGSVGElement | null>(null);
  const needleSvgRef = useRef<SVGSVGElement | null>(null);
  const rotationModeRef = useRef<RotationMode>("needle");
  const motionEnabledRef = useRef<boolean>(true);
  const isDraggingRef = useRef<boolean>(false);
  const isLockedRef = useRef<boolean>(false);

  // Harmonic oil-damped spring state for lifelike magnetic needle physics (60/120fps)
  const springRef = useRef<{
    pos: number;
    target: number;
    vel: number;
    rafId: number;
    lastTs: number;
    active: boolean;
  }>({
    pos: initialDeg,
    target: initialDeg,
    vel: 0,
    rafId: 0,
    lastTs: 0,
    active: false,
  });

  const dragSessionRef = useRef<{
    active: boolean;
    startedDragging: boolean;
    startX: number;
    startY: number;
    lastAngle: number;
  }>({ active: false, startedDragging: false, startX: 0, startY: 0, lastAngle: 0 });
  const lastEmittedDirRef = useRef<string>(selectedDirection);
  const visualDegRef = useRef<number>(initialDeg);
  const rawSensorDegRef = useRef<number | null>(null);
  const sensorRingRef = useRef<number[]>([]);
  const rawTiltRef = useRef<{ beta: number; gamma: number }>({ beta: 0, gamma: 0 });

  /**
   * Direct GPU transform helper — drives BOTH the sculpted brass dial & oil-immersed Tianchi needle at 60/120fps.
   * Zero CSS transition fights: physics rAF loop handles spring overshoot & settle directly!
   */
  const applyTransformsDirect = useCallback((deg: number, modeOverride?: RotationMode) => {
    const mode = modeOverride ?? rotationModeRef.current;
    const svg = svgDialRef.current;
    const needle = needleSvgRef.current;

    if (svg) {
      svg.style.transition = "none";
      svg.style.transform =
        mode === "dial" ? `rotate3d(0, 0, 1, ${-deg.toFixed(3)}deg)` : "rotate3d(0, 0, 1, 0deg)";
    }
    if (needle) {
      needle.style.transition = "none";
      const needleDeg = mode === "needle" ? deg : -deg;
      needle.style.transform = `rotate3d(0, 0, 1, ${needleDeg.toFixed(3)}deg)`;
    }
  }, []);

  const stopSpring = useCallback(() => {
    const sp = springRef.current;
    if (sp.rafId) {
      window.cancelAnimationFrame(sp.rafId);
      sp.rafId = 0;
    }
    sp.active = false;
    sp.vel = 0;
  }, []);

  const animateSpringTo = useCallback(
    (targetVisualDeg: number) => {
      const sp = springRef.current;
      sp.target = targetVisualDeg;
      sp.lastTs = 0;

      if (!motionEnabledRef.current) {
        stopSpring();
        sp.pos = targetVisualDeg;
        visualDegRef.current = targetVisualDeg;
        applyTransformsDirect(targetVisualDeg);
        setVisualDeg(targetVisualDeg);
        setHeading(normDeg(targetVisualDeg));
        return;
      }

      if (sp.active) return;
      sp.active = true;

      let lastCommittedInt = Math.round(normDeg(sp.pos));

      const stepFrame = (nowTs: number) => {
        const dt = sp.lastTs ? Math.min(0.04, Math.max(0.004, (nowTs - sp.lastTs) / 1000)) : 0.016;
        sp.lastTs = nowTs;

        // Underdamped oil-compass harmonic spring (natural slight magnetic overshoot & velvety settle)
        const stiffness = 112;
        const damping = 13.8;
        const displacement = sp.pos - sp.target;
        const force = -stiffness * displacement - damping * sp.vel;
        sp.vel += force * dt;
        sp.pos += sp.vel * dt;

        visualDegRef.current = sp.pos;
        applyTransformsDirect(sp.pos);

        const nextNorm = normDeg(sp.pos);
        const nextInt = Math.round(nextNorm) % 360;
        if (nextInt !== lastCommittedInt) {
          lastCommittedInt = nextInt;
          setVisualDeg(sp.pos);
          setHeading(nextNorm);
        }

        if (Math.abs(sp.pos - sp.target) < 0.06 && Math.abs(sp.vel) < 0.15) {
          sp.pos = sp.target;
          sp.vel = 0;
          sp.active = false;
          sp.rafId = 0;
          visualDegRef.current = sp.target;
          applyTransformsDirect(sp.target);
          setVisualDeg(sp.target);
          setHeading(normDeg(sp.target));
          return;
        }

        sp.rafId = window.requestAnimationFrame(stepFrame);
      };

      sp.rafId = window.requestAnimationFrame(stepFrame);
    },
    [applyTransformsDirect, stopSpring]
  );

  // Subtle ambient oil-float micro-oscillation when idle in sim mode (gives authentic living magnetic needle feel)
  useEffect(() => {
    motionEnabledRef.current = motionEnabled;
    if (!mounted || !motionEnabled || sensorMode === "live" || isLocked) return;

    let rafId = 0;
    const startTs = performance.now();
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const breathe = (now: number) => {
      if (!springRef.current.active && !isDraggingRef.current && !isLockedRef.current) {
        const t = (now - startTs) / 1000;
        // Organic dual-harmonic subtle magnetic drift (±0.85°)
        const microOffset = Math.sin(t * 1.45) * 0.58 + Math.sin(t * 2.7 + 1.1) * 0.27;
        const base = visualDegRef.current;
        const needle = needleSvgRef.current;
        if (needle) {
          const mode = rotationModeRef.current;
          const deg = (mode === "needle" ? base : -base) + microOffset;
          needle.style.transform = `rotate3d(0, 0, 1, ${deg.toFixed(3)}deg)`;
        }
      }
      rafId = window.requestAnimationFrame(breathe);
    };
    rafId = window.requestAnimationFrame(breathe);
    return () => window.cancelAnimationFrame(rafId);
  }, [mounted, motionEnabled, sensorMode, isLocked]);

  useEffect(() => {
    return () => stopSpring();
  }, [stopSpring]);

  useEffect(() => {
    rotationModeRef.current = rotationMode;
    applyTransformsDirect(visualDegRef.current, rotationMode);
  }, [rotationMode, applyTransformsDirect]);

  const moveToTargetDeg = useCallback(
    (targetRawDeg: number, instant = false) => {
      const nextNorm = normDeg(targetRawDeg);
      const basePos = springRef.current.active ? springRef.current.pos : visualDegRef.current;
      const delta = shortestDeltaDeg(normDeg(basePos), nextNorm);
      const nextVisual = basePos + delta;

      if (instant) {
        stopSpring();
        springRef.current.pos = nextVisual;
        springRef.current.target = nextVisual;
        visualDegRef.current = nextVisual;
        applyTransformsDirect(nextVisual);
        setVisualDeg(nextVisual);
        setHeading(nextNorm);
      } else {
        animateSpringTo(nextVisual);
      }
    },
    [animateSpringTo, applyTransformsDirect, stopSpring]
  );

  useEffect(() => {
    setMounted(true);
    setNowDate(new Date());
    const timer = window.setInterval(() => setNowDate(new Date()), 60_000);

    // Default-on mobile compass auto-activation:
    // - Android / direct DeviceOrientation mobile browsers start live sensing immediately on mount.
    // - iOS/iPadOS 13+ Safari surfaces a 1-tap inline permission banner (WebKit requires user gesture).
    // - Desktop browsers without mobile magnetometer fall back silently to interactive simulation mode.
    if (typeof window !== "undefined") {
      const ua = typeof navigator !== "undefined" ? navigator.userAgent || "" : "";
      const isTouchMobile =
        /Android|iPhone|iPad|iPod|Mobile/i.test(ua) ||
        (typeof navigator !== "undefined" &&
          navigator.maxTouchPoints > 0 &&
          Boolean(window.matchMedia?.("(pointer: coarse)").matches));

      if (!isTouchMobile || !("DeviceOrientationEvent" in window)) {
        autoStartRef.current = false;
        setSensorMode("unsupported");
      } else {
        const DOE = window.DeviceOrientationEvent as unknown as DeviceOrientationConstructorWithPermission;
        if (typeof DOE.requestPermission === "function") {
          autoStartRef.current = false;
          setSensorMode("needs_permission");
        } else {
          autoStartRef.current = true;
          setSensorMode("live");
        }
      }
    }

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    isLockedRef.current = isLocked;
  }, [isLocked]);

  const dailySchedule = useMemo(
    () => calculateDailyShichenSchedule(nowDate, xiYong, jiShen),
    [nowDate, xiYong, jiShen]
  );

  const activeShichenIdx = selectedShichenIdx ?? dailySchedule.currentShichenIndex;
  const isLiveNow = selectedShichenIdx === null || selectedShichenIdx === dailySchedule.currentShichenIndex;

  const activeQimenDate = useMemo(() => {
    if (isLiveNow) return nowDate;
    return new Date(
      nowDate.getFullYear(),
      nowDate.getMonth(),
      nowDate.getDate(),
      SHICHEN_SAMPLE_HOURS[activeShichenIdx] ?? 10,
      30,
      0
    );
  }, [nowDate, isLiveNow, activeShichenIdx]);

  const liveQimen = useMemo(() => calculateLiveQimenBoard(activeQimenDate), [activeQimenDate]);
  const activeSlot = dailySchedule.slots[activeShichenIdx] || dailySchedule.slots[0];

  const palaceByDir = useMemo(() => {
    const map = new Map<string, FengShuiAnnualPalace>();
    for (const p of fengShui.palaces) map.set(p.direction, p);
    return map;
  }, [fengShui.palaces]);

  useEffect(() => {
    if (
      sensorMode !== "live" &&
      !isLocked &&
      selectedDirection !== "中宮" &&
      selectedDirection !== lastEmittedDirRef.current
    ) {
      lastEmittedDirRef.current = selectedDirection;
      moveToTargetDeg(DIRECTION_TO_DEG[selectedDirection], false);
    }
  }, [selectedDirection, sensorMode, isLocked, moveToTargetDeg]);

  const facingMountain = useMemo(() => getMountainFromHeading(heading), [heading]);
  const sittingMountain = useMemo(() => getMountainFromHeading(heading + 180), [heading]);
  const activePalace = palaceByDir.get(facingMountain.dir) || fengShui.palaces[0];
  const activeQimenPalace = liveQimen.byDirection[facingMountain.dir] || liveQimen.palaces[0];
  const activeQimenPattern81 = useMemo(
    () => (activeQimenPalace ? lookupQimen81Pattern(activeQimenPalace.heavenStem, activeQimenPalace.earthStem) : null),
    [activeQimenPalace]
  );

  const monthlyChart = useMemo(() => calculateMonthlyFlyingStar(nowDate), [nowDate]);
  const activeMonthlyPalace = monthlyChart.byDirection[facingMountain.dir as Direction8] || monthlyChart.palaces[0];
  const activeStarCombo = useMemo(
    () => evaluateAnnualMonthlyCombo(activePalace?.starNumber || 9, activeMonthlyPalace?.starNum || 1),
    [activePalace?.starNumber, activeMonthlyPalace?.starNum]
  );
  const period9Mountain = PERIOD9_24_MOUNTAIN_DB[facingMountain.name] || PERIOD9_24_MOUNTAIN_DB["午"];
  const degreePrecision = useMemo(() => evaluateFengShuiDegree(heading), [heading]);
  const sixRoomGuide = useMemo(
    () =>
      buildSixRoomFengShuiGuide({
        facingDir: facingMountain.dir as Direction8,
        sittingDir: sittingMountain.dir as Direction8,
        kuaName: fengShui.kuaName,
        bestDirections: fengShui.bestDirections,
        annualPalaces: fengShui.palaces,
        monthlyChart,
        xiYongElement: xiYong[0],
      }),
    [facingMountain.dir, sittingMountain.dir, fengShui.kuaName, fengShui.bestDirections, fengShui.palaces, monthlyChart, xiYong]
  );

  useEffect(() => {
    if (facingMountain.dir !== lastEmittedDirRef.current) {
      lastEmittedDirRef.current = facingMountain.dir;
      onSelectDirection(facingMountain.dir);
    }
  }, [facingMountain.dir, onSelectDirection]);

  // Real-time magnetometer sensor loop
  useEffect(() => {
    if (sensorMode !== "live") {
      setHasLiveSignal(false);
      return;
    }
    stopSpring();
    let receivedAnyReading = false;
    let rafId = 0;
    let lastFrameTs = 0;
    let lastCommittedIntDeg = Math.round(normDeg(visualDegRef.current));
    let lastTiltCommitTs = 0;
    sensorRingRef.current = [];

    const handleOrientation = (ev: Event) => {
      const e = ev as DeviceOrientationEventiOS;
      let rawDeg: number | null = null;
      if (typeof e.webkitCompassHeading === "number" && !Number.isNaN(e.webkitCompassHeading)) {
        if (typeof e.webkitCompassAccuracy === "number" && e.webkitCompassAccuracy < 0) return;
        rawDeg = normDeg(e.webkitCompassHeading);
        if (typeof e.webkitCompassAccuracy === "number") {
          setCompassAccuracy(Math.round(e.webkitCompassAccuracy));
        }
      } else if (typeof e.alpha === "number" && !Number.isNaN(e.alpha)) {
        const screenAngle =
          typeof window !== "undefined" && window.screen?.orientation?.angle
            ? window.screen.orientation.angle
            : 0;
        rawDeg = normDeg(360 - e.alpha + screenAngle);
      }
      if (rawDeg === null) return;
      if (!receivedAnyReading) {
        receivedAnyReading = true;
        autoStartRef.current = false;
        setHasLiveSignal(true);
      }

      const ring = sensorRingRef.current;
      ring.push(rawDeg);
      if (ring.length > 5) ring.shift();
      rawSensorDegRef.current = circularMedianDeg(ring);

      rawTiltRef.current = {
        beta: typeof e.beta === "number" && !Number.isNaN(e.beta) ? e.beta : 0,
        gamma: typeof e.gamma === "number" && !Number.isNaN(e.gamma) ? e.gamma : 0,
      };
    };

    const tick = (nowTs: number) => {
      const dtSec = lastFrameTs ? Math.min(0.05, Math.max(0.004, (nowTs - lastFrameTs) / 1000)) : 0.016;
      lastFrameTs = nowTs;

      if (!isLockedRef.current && rawSensorDegRef.current !== null) {
        const currentNorm = normDeg(visualDegRef.current);
        const delta = shortestDeltaDeg(currentNorm, rawSensorDegRef.current);
        const absDelta = Math.abs(delta);
        if (absDelta >= 0.6) {
          const stiffness = absDelta < 5 ? 5.5 : absDelta < 25 ? 9.5 : 14.5;
          const factor = 1 - Math.exp(-stiffness * dtSec);
          visualDegRef.current += delta * factor;
          springRef.current.pos = visualDegRef.current;
          springRef.current.target = visualDegRef.current;
          applyTransformsDirect(visualDegRef.current);

          const nextNorm = normDeg(visualDegRef.current);
          const nextInt = Math.round(nextNorm) % 360;
          if (nextInt !== lastCommittedIntDeg) {
            lastCommittedIntDeg = nextInt;
            setVisualDeg(visualDegRef.current);
            setHeading(nextNorm);
          }
        }
      }

      if (receivedAnyReading && nowTs - lastTiltCommitTs > 90) {
        lastTiltCommitTs = nowTs;
        const { beta, gamma } = rawTiltRef.current;
        const clampedX = Math.max(-9, Math.min(9, (gamma / 35) * 9));
        const clampedY = Math.max(-9, Math.min(9, (beta / 35) * 9));
        const isLevel = Math.abs(beta) <= 24 && Math.abs(gamma) <= 24;
        setTiltState({ x: Number(clampedX.toFixed(1)), y: Number(clampedY.toFixed(1)), isLevel });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const supportsAbsolute = "ondeviceorientationabsolute" in window;
    const evtName = supportsAbsolute ? "deviceorientationabsolute" : "deviceorientation";
    window.addEventListener(evtName, handleOrientation, true);
    rafId = window.requestAnimationFrame(tick);

    const fallbackTimer = window.setTimeout(() => {
      if (!receivedAnyReading) {
        const wasAutoStart = autoStartRef.current;
        autoStartRef.current = false;
        setSensorMode("unsupported");
        if (!wasAutoStart) {
          toast.info("未偵測到手機磁力計（常見於桌機瀏覽器），已維持互動模擬轉盤");
        }
      }
    }, 1800);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener(evtName, handleOrientation, true);
    };
  }, [sensorMode, applyTransformsDirect, stopSpring]);

  const requestMobileCompass = useCallback(async () => {
    if (typeof window === "undefined") return;
    setIsLocked(false);
    autoStartRef.current = false;

    if (sensorMode === "live") {
      setSensorMode("sim");
      setShowCompassModal(false);
      toast.info("已暫停實景感測，切回手動互動轉盤");
      return;
    }

    if (!("DeviceOrientationEvent" in window)) {
      setSensorMode("unsupported");
      toast.warning("此裝置無磁力計感測器，請直接使用互動模擬轉盤或改用手機開啟");
      return;
    }

    setSensorMode("requesting");
    try {
      const DOE = window.DeviceOrientationEvent as unknown as DeviceOrientationConstructorWithPermission;
      if (typeof DOE.requestPermission === "function") {
        const res = await DOE.requestPermission();
        if (res === "granted") {
          setSensorMode("live");
          setShowCompassModal(false);
          toast.success("手機實景磁力計已連線！平握手機轉身即可實時測向");
        } else {
          setSensorMode("denied");
          toast.error("未授予方向感測器權限，可隨時於 Safari 設定重新允許");
        }
      } else {
        setSensorMode("live");
        setShowCompassModal(false);
        toast.success("已啟動油浸穩流磁力計，平握手機即可實時測向");
      }
    } catch {
      setSensorMode("denied");
      toast.warning("需於手機 HTTPS 環境授權感測器，已暫切互動模擬轉盤");
    }
  }, [sensorMode]);

  const getPointerAngle = (clientX: number, clientY: number) => {
    if (!dialRef.current) return 0;
    const rect = dialRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isLocked) {
      toast.info("方位已鎖定，請先點擊「已鎖定」解除再旋轉羅盤");
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    dragSessionRef.current = {
      active: true,
      startedDragging: false,
      startX: e.clientX,
      startY: e.clientY,
      lastAngle: getPointerAngle(e.clientX, e.clientY),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const sess = dragSessionRef.current;
    if (!sess.active) return;

    if (!sess.startedDragging) {
      const dist = Math.hypot(e.clientX - sess.startX, e.clientY - sess.startY);
      if (dist < 4) return;
      sess.startedDragging = true;
      isDraggingRef.current = true;
      stopSpring();
      if (sensorMode === "live") setSensorMode("sim");
      setIsDragging(true);
    }

    const cur = getPointerAngle(e.clientX, e.clientY);
    const step = shortestDeltaDeg(sess.lastAngle, cur);
    sess.lastAngle = cur;
    visualDegRef.current += rotationModeRef.current === "needle" ? step : -step;
    springRef.current.pos = visualDegRef.current;
    springRef.current.target = visualDegRef.current;
    applyTransformsDirect(visualDegRef.current);
    setVisualDeg(visualDegRef.current);
    setHeading(normDeg(visualDegRef.current));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const sess = dragSessionRef.current;
    if (!sess.active) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
    sess.active = false;
    if (sess.startedDragging) {
      sess.startedDragging = false;
      isDraggingRef.current = false;
      setIsDragging(false);
    }
  };

  const aimAtDirection = useCallback(
    (dir: FengShuiAnnualPalace["direction"], toastMsg?: string) => {
      if (dir === "中宮") return;
      setIsLocked(false);
      if (sensorMode === "live") setSensorMode("sim");
      lastEmittedDirRef.current = dir;
      moveToTargetDeg(DIRECTION_TO_DEG[dir], false);
      onSelectDirection(dir);
      if (toastMsg) toast.success(toastMsg);
    },
    [sensorMode, onSelectDirection, moveToTargetDeg]
  );

  const handleSelectShichen = useCallback(
    (idx: number) => {
      setSelectedShichenIdx(idx);
      const slot = dailySchedule.slots[idx];
      if (slot) {
        aimAtDirection(
          slot.bestDirection,
          `已切換 ${slot.label} (${slot.range})｜羅盤轉向 ${slot.bestDoor}・${slot.bestDirection}`
        );
      }
    },
    [dailySchedule.slots, aimAtDirection]
  );

  const toggleLock = useCallback(() => {
    setIsLocked((prev) => {
      const next = !prev;
      if (next) {
        setLockFlashActive(true);
        window.setTimeout(() => setLockFlashActive(false), 680);
        toast.success(`已鎖定讀數：${Math.round(heading)}° ${facingMountain.dir}（${facingMountain.name}山）`);
      } else {
        toast.info("已解除方位鎖定");
      }
      return next;
    });
  }, [heading, facingMountain.dir, facingMountain.name]);

  // Practical 4-Scenario Goal Cards (immediately answers "What do I use the Luopan for right now?")
  const scenarioCards = useMemo(() => {
    const nineDir = fengShui.palaces.find((p) => p.starNumber === 9)?.direction || "東南";
    const fiveDir = fengShui.palaces.find((p) => p.starNumber === 5)?.direction || "正南";
    const twoDir = fengShui.palaces.find((p) => p.starNumber === 2)?.direction || "西北";
    // Pick best sleeping/personal direction that avoids 5-Yellow and 2-Black
    const sleepChoice =
      fengShui.bestDirections.find((b) => b.direction !== fiveDir && b.direction !== twoDir) ||
      fengShui.bestDirections[0];
    const sleepDir = (sleepChoice?.direction || "西南") as FengShuiAnnualPalace["direction"];

    return [
      {
        id: "wealth",
        title: "辦公・催旺財位",
        subtitle: "擺書桌／常駐工作區",
        dir: nineDir,
        badge: "九紫當旺",
        tone: "jade" as const,
        icon: Briefcase,
        layer: "fengshui" as LuopanLayerMode,
      },
      {
        id: "sleep",
        title: "睡眠・床頭安神",
        subtitle: `本命${sleepChoice?.label.slice(0, 2) || "天醫"}且避煞`,
        dir: sleepDir,
        badge: `${fengShui.kuaName}吉位`,
        tone: "gold" as const,
        icon: BedDouble,
        layer: "hybrid" as LuopanLayerMode,
      },
      {
        id: "qimen",
        title: "此刻奇門出門",
        subtitle: `${activeSlot.label}最佳談判／辦事方`,
        dir: liveQimen.bestDoorDirection,
        badge: activeSlot.bestDoor,
        tone: "indigo" as const,
        icon: Navigation,
        layer: "qimen" as LuopanLayerMode,
      },
      {
        id: "avoid",
        title: "年度避煞紅區",
        subtitle: "忌動土敲打／宜靜置",
        dir: fiveDir,
        badge: "五黃避煞",
        tone: "cinnabar" as const,
        icon: Ban,
        layer: "fengshui" as LuopanLayerMode,
      },
    ];
  }, [fengShui.palaces, fengShui.bestDirections, fengShui.kuaName, liveQimen.bestDoorDirection, activeSlot.label, activeSlot.bestDoor]);

  // Watch the Brass Compass Dial itself so Floating Mini-Luopan glides in the moment the dial leaves viewport!
  useEffect(() => {
    const el = dialRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const scrolledPast = typeof window !== "undefined" && window.scrollY > 96;
        setIsStageVisible(entry.isIntersecting || !scrolledPast);
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const inView = rect.bottom > 80 && rect.top < window.innerHeight;
      setIsStageVisible(inView || window.scrollY <= 96);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setHudPulseKey((k) => k + 1);
    if (!hasMountedDirRef.current) {
      hasMountedDirRef.current = true;
      return;
    }
    setTurnPopoverVisible(true);
    if (turnPopoverTimerRef.current) window.clearTimeout(turnPopoverTimerRef.current);
    turnPopoverTimerRef.current = window.setTimeout(() => {
      setTurnPopoverVisible(false);
    }, 3200);
    return () => {
      if (turnPopoverTimerRef.current) window.clearTimeout(turnPopoverTimerRef.current);
    };
  }, [facingMountain.dir]);

  const openLockedDetailModal = useCallback(() => {
    setIsLocked(true);
    setShowDetailModal(true);
  }, []);

  // Unified 4-Factor Spatial + Real-Time Qimen Master Verdict (Powered by full 45-pair XuanKong DB!)
  const isPersonalBest = useMemo(
    () => fengShui.bestDirections.some((b) => b.direction === facingMountain.dir),
    [fengShui.bestDirections, facingMountain.dir]
  );

  const plainVerdict = useMemo(
    () =>
      evaluateLuopanMasterVerdict({
        facingDir: facingMountain.dir as Direction8,
        facingMountainName: facingMountain.name,
        annualStarNum: activePalace?.starNumber || 9,
        annualStarName: activePalace?.starName || "九紫右弼",
        annualNature: activePalace?.nature || "吉星",
        personalMatch: activePalace?.personalMatch || "",
        isPersonalBest,
        starCombo: activeStarCombo,
        period9Mountain,
        degreePrecision,
        qimenScore: activeQimenPalace?.score ?? 65,
        qimenDoor: activeQimenPalace?.door || "開門",
        qimenDeity: activeQimenPalace?.deity || "值符",
        qimenRating: activeQimenPalace?.rating || "吉門利方",
        bestQimenDir: liveQimen.bestDoorDirection,
        bestQimenDoor: activeSlot.bestDoor,
        shichenLabel: activeSlot.label,
        shichenRange: activeSlot.range,
      }),
    [
      facingMountain.dir,
      facingMountain.name,
      activePalace,
      isPersonalBest,
      activeStarCombo,
      period9Mountain,
      degreePrecision,
      activeQimenPalace,
      liveQimen.bestDoorDirection,
      activeSlot.bestDoor,
      activeSlot.label,
      activeSlot.range,
    ]
  );

  const top3Shichen = useMemo(
    () => [...dailySchedule.slots].sort((a, b) => b.score - a.score).slice(0, 3),
    [dailySchedule.slots]
  );

  const signalHealthLabel =
    sensorMode === "initializing"
      ? "偵測感測器…"
      : sensorMode === "needs_permission"
      ? "待授權感測"
      : sensorMode === "requesting"
      ? "請求授權中…"
      : sensorMode === "denied"
      ? "未授權（模擬）"
      : sensorMode === "unsupported"
      ? "桌機模擬"
      : sensorMode === "sim"
      ? "手動預覽"
      : !hasLiveSignal
      ? "感測連線中…"
      : !tiltState.isLevel
      ? "請放平手機"
      : compassAccuracy !== null && compassAccuracy > 20
      ? `請畫 ∞ (±${compassAccuracy}°)`
      : compassAccuracy !== null
      ? `實景 ±${compassAccuracy}°`
      : "實景穩流中";

  const bestQimenPalace = liveQimen.byDirection[liveQimen.bestDoorDirection];
  const bestPattern81 = bestQimenPalace
    ? lookupQimen81Pattern(bestQimenPalace.heavenStem, bestQimenPalace.earthStem)
    : null;
  const avoidPalace = liveQimen.palaces.find((qp) => qp.door === "死門");
  const voidDirs = liveQimen.palaces.filter((qp) => qp.isVoid).map((qp) => qp.direction).join("、");
  const horseDir = liveQimen.palaces.find((qp) => qp.isHorse)?.direction;

  return (
    <div className="space-y-4 pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:pb-0">
      {/* 1. Professional conclusion-first header: verdict, basis, two term lines, sensor state */}
      <div className="space-y-2.5 pb-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 font-serif-editorial font-bold text-[26px] leading-tight tracking-tight">
            現在，往<span className="tone-jade">{liveQimen.bestDoorDirection}</span>
          </h3>
<div className="flex shrink-0 flex-col items-stretch gap-2">

            <button
              type="button"
              onClick={() => {
                if (sensorMode === "unsupported") {
                  setModalTab("sensor");
                  setShowCompassModal(true);
                } else {
                  requestMobileCompass();
                }
              }}
              className={`min-h-[40px] px-2 py-1.5 rounded-full text-[11.5px] font-bold whitespace-nowrap flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-[0.97] ${
                sensorMode === "live"
                  ? "pill-jade ring-1 ring-[var(--accent-jade)]/45"
                  : sensorMode === "needs_permission" || sensorMode === "sim" || sensorMode === "denied"
                  ? "btn-imperial"
                  : "surface-elevated hover:border-[var(--border-strong)]"
              }`}
            >
              <LocateFixed className="w-3.5 h-3.5 shrink-0" />
              {sensorMode === "live" ? signalHealthLabel : sensorMode === "needs_permission" ? "一鍵授權測向" : sensorMode === "sim" ? "恢復實景感測" : sensorMode === "denied" ? "重新授權測向" : "手機實景說明"}
            </button>
            <div className="flex gap-1.5">
              <button type="button" onClick={toggleLock} aria-label={isLocked ? "解除鎖定" : "鎖定方位"} className={`min-h-[40px] min-w-[40px] px-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer active:scale-[0.97] ${isLocked ? "pill-cinnabar font-bold" : "surface-elevated hover:border-[var(--border-strong)]"}`}>
                {isLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{isLocked ? "已鎖定" : "鎖定"}</span>
              </button>
              <button type="button" aria-label="歸北" onClick={() => { setIsLocked(false); if (sensorMode === "live") setSensorMode("sim"); moveToTargetDeg(0, false); toast.info("羅盤已歸北 0°（正北・子山）"); }} className="min-h-[40px] min-w-[40px] px-2 rounded-xl surface-elevated text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer hover:border-[var(--border-strong)] active:scale-[0.97]">
                <RotateCcw className="w-3.5 h-3.5" /><span className="hidden sm:inline">歸北</span>
              </button>
              <button type="button" aria-label="圖鑑" onClick={() => { setModalTab("guide"); setShowCompassModal(true); }} className="min-h-[40px] min-w-[40px] px-2 rounded-xl surface-elevated text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer hover:border-[var(--border-strong)] active:scale-[0.97]">
                <HelpCircle className="w-3.5 h-3.5 tone-indigo" /><span className="hidden sm:inline">圖鑑</span>
              </button>
            </div>
          </div>
        </div>
        <p className="text-[13px] leading-relaxed text-[var(--text-main)]">
              {liveQimen.bestDoorSummary}
              {bestPattern81 ? `，格局「${bestPattern81.patternName.split("・")[0]}」` : ""}
              {avoidPalace ? `；${avoidPalace.direction}死門先避開` : ""}。
            </p>
            <p className="text-[11.5px] leading-[1.65] text-[var(--text-muted)]">
              奇門 <strong className="tone-jade">{liveQimen.dunType}{liveQimen.juNumber}局</strong> · {activeSlot.label}（{activeSlot.range}）· 值符{liveQimen.zhiFuStar} · 值使{liveQimen.zhiShiDoor} · 拆補定局
              <br />
          風水 九運離火 · 流年中宮{fengShui.centerStarName.slice(0, 4)} · 流月{monthlyChart.solarMonthLabel} · 本命{fengShui.kuaName}（{fengShui.lifeGroup}）
        </p>
        <div className="text-xs text-[var(--text-muted)] flex flex-wrap gap-x-3 gap-y-1">
          <span>此刻奇門 <strong className="text-[var(--text-main)]">{liveQimen.bestDoorDirection}{bestQimenPalace?.door}</strong>{bestPattern81 ? ` · ${bestPattern81.patternName.split("・")[0]}` : ""}</span>
          <span>我與我家 <strong className="text-[var(--text-main)]">坐{sittingMountain.name}向{facingMountain.name} · {Math.round(heading)}°</strong></span>
          <span>今年流年 <strong className="text-[var(--text-main)]">{fengShui.centerStarName.slice(0, 4)}入中</strong></span>
        </div>
      </div>

      {/* 2. Scenario chips: one row, switch verdict direction + layer */}
      <div className="grid grid-cols-4 gap-2" role="group" aria-label="實用場景">
        {scenarioCards.map((sc) => {
          const isActive = facingMountain.dir === sc.dir;
          const short = sc.id === "wealth" ? "辦公" : sc.id === "sleep" ? "睡覺" : sc.id === "qimen" ? "出門談事" : "避開";
          return (
            <button
              key={sc.id}
              type="button"
              style={{ borderRadius: 14 }}
              onClick={() => {
                setLayerMode(sc.layer);
                setInsightTab(sc.id === "qimen" ? "grid" : "detail");
                if (sc.id === "qimen") setGridMode("qimen");
                aimAtDirection(sc.dir, `已轉向【${sc.title}】：${sc.dir}（${sc.badge}）`);
              }}
              className={`h-[50px] px-1 py-1 text-[12.5px] leading-tight font-medium whitespace-nowrap border transition-all cursor-pointer active:scale-[0.97] ${
                isActive
                  ? sc.tone === "cinnabar" ? "pill-cinnabar border-[var(--accent-cinnabar)]" : "btn-imperial border-transparent"
                  : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-main)]"
              }`}
            >
              {short}<span className="block text-[11.5px] font-medium opacity-80">{sc.dir}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Main 12-Col Split-Screen Command Deck (5 cols Sticky Compass + 7 cols Practical Insight Deck) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <LuopanCompassDial
          stageSectionRef={stageSectionRef}
          dialRef={dialRef}
          svgDialRef={svgDialRef}
          needleSvgRef={needleSvgRef}
          mounted={mounted}
          layerMode={layerMode}
          onLayerModeChange={setLayerMode}
          rotationMode={rotationMode}
          onRotationModeChange={setRotationMode}
          motionEnabled={motionEnabled}
          onToggleMotion={() => setMotionEnabled((v) => !v)}
          sensorMode={sensorMode}
          hasLiveSignal={hasLiveSignal}
          signalHealthLabel={signalHealthLabel}
          tiltState={tiltState}
          onRequestMobileCompass={requestMobileCompass}
          onOpenSensorHelp={() => {
            setModalTab("sensor");
            setShowCompassModal(true);
          }}
          heading={heading}
          visualDeg={visualDeg}
          isLocked={isLocked}
          isDragging={isDragging}
          lockFlashActive={lockFlashActive}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          turnPopoverVisible={turnPopoverVisible}
          showDetailModal={showDetailModal}
          onDismissTurnPopover={() => setTurnPopoverVisible(false)}
          onOpenLockedDetailModal={openLockedDetailModal}
          onTianchiTap={() => {
            if (!dragSessionRef.current.startedDragging) {
              openLockedDetailModal();
            }
          }}
          onAimAtDirection={aimAtDirection}
          onSliderChange={(deg) => {
            if (isLocked) return;
            if (sensorMode === "live") setSensorMode("sim");
            moveToTargetDeg(deg, true);
          }}
          hudPulseKey={hudPulseKey}
          facingMountain={facingMountain}
          sittingMountain={sittingMountain}
          palaceByDir={palaceByDir}
          liveQimen={liveQimen}
          activePalace={activePalace}
          activeQimenPalace={activeQimenPalace}
          activeMonthlyPalace={activeMonthlyPalace}
          activeStarCombo={activeStarCombo}
          period9Mountain={period9Mountain}
          degreePrecision={degreePrecision}
          plainVerdict={plainVerdict}
        />

        <LuopanInsightTabs
          insightTab={insightTab}
          onInsightTabChange={setInsightTab}
          gridMode={gridMode}
          onGridModeChange={setGridMode}
          fengShui={fengShui}
          heading={heading}
          facingMountain={facingMountain}
          sittingMountain={sittingMountain}
          plainVerdict={plainVerdict}
          activePalace={activePalace}
          activeMonthlyPalace={activeMonthlyPalace}
          monthlyChart={monthlyChart}
          activeStarCombo={activeStarCombo}
          period9Mountain={period9Mountain}
          degreePrecision={degreePrecision}
          activeQimenPalace={activeQimenPalace}
          activeQimenPattern81={activeQimenPattern81}
          liveQimen={liveQimen}
          dailySchedule={dailySchedule}
          activeSlot={activeSlot}
          activeShichenIdx={activeShichenIdx}
          isLiveNow={isLiveNow}
          top3Shichen={top3Shichen}
          sixRoomGuide={sixRoomGuide}
          onSelectShichen={handleSelectShichen}
          onResetToLiveNow={() => {
            setSelectedShichenIdx(null);
            const cur = dailySchedule.slots[dailySchedule.currentShichenIndex];
            if (cur) aimAtDirection(cur.bestDirection, `已回到當下即時（${cur.label}）`);
          }}
          onAimAtDirection={aimAtDirection}
        />
      </div>

      <LuopanSensorModal
        mounted={mounted}
        isStageVisible={isStageVisible}
        showDetailModal={showDetailModal}
        onShowDetailModalChange={setShowDetailModal}
        showCompassModal={showCompassModal}
        onShowCompassModalChange={setShowCompassModal}
        modalTab={modalTab}
        onModalTabChange={setModalTab}
        sensorMode={sensorMode}
        onRequestMobileCompass={requestMobileCompass}
        onKeepSimMode={() => {
          setSensorMode("sim");
          setShowCompassModal(false);
        }}
        onUnlockAndCloseDetail={() => {
          setIsLocked(false);
          setShowDetailModal(false);
        }}
        onOpenLockedDetailModal={openLockedDetailModal}
        onScrollToStage={() => stageSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
        heading={heading}
        facingMountain={facingMountain}
        sittingMountain={sittingMountain}
        plainVerdict={plainVerdict}
        activePalace={activePalace}
        activeMonthlyPalace={activeMonthlyPalace}
        activeStarCombo={activeStarCombo}
        period9Mountain={period9Mountain}
        degreePrecision={degreePrecision}
        activeQimenPalace={activeQimenPalace}
        activeQimenPattern81={activeQimenPattern81}
        activeSlot={activeSlot}
        liveQimen={liveQimen}
        fengShui={fengShui}
      />

      {/* Layer: home (玄空八宅 sole home here; /home-direction stays the SEO entry) */}
      <details className="surface-card rounded-xl px-4 py-3 group">
        <summary className="cursor-pointer list-none flex min-h-[40px] items-center justify-between gap-2 text-sm font-medium">
          <span>我與我家・玄空八宅</span>
          <span className="text-xs text-[var(--text-muted)] font-medium group-open:hidden">展開</span>
          <span className="text-xs text-[var(--text-muted)] font-medium hidden group-open:inline">收合</span>
        </summary>
        <div className="pt-3"><XuanKongBaZhaiCard /></div>
      </details>

      {/* Layer: professional plate details, terms live here */}
      <details className="surface-card rounded-xl px-4 py-3 group">
        <summary className="cursor-pointer list-none flex min-h-[40px] items-center justify-between gap-2 text-sm font-medium">
          <span>盤面細節・定局口徑</span>
          <span className="text-xs text-[var(--text-muted)] font-medium group-open:hidden">展開</span>
          <span className="text-xs text-[var(--text-muted)] font-medium hidden group-open:inline">收合</span>
        </summary>
        <dl className="pt-3 space-y-2 text-[13px] leading-relaxed">
          <div className="flex gap-3"><dt className="w-20 shrink-0 font-medium text-[var(--text-muted)]">定局</dt><dd>拆補定局 · {liveQimen.jieQi}{liveQimen.yuanName} · {liveQimen.dunType}{liveQimen.juNumber}局 · 旬首{liveQimen.xunHead} · {liveQimen.boardFormation}</dd></div>
          <div className="flex gap-3"><dt className="w-20 shrink-0 font-medium text-[var(--text-muted)]">值符值使</dt><dd>值符{liveQimen.zhiFuStar} · 值使{liveQimen.zhiShiDoor}落{liveQimen.zhiShiDirection}</dd></div>
          <div className="flex gap-3"><dt className="w-20 shrink-0 font-medium text-[var(--text-muted)]">主客</dt><dd>{liveQimen.hostGuestRelation.relationLabel}：{liveQimen.hostGuestRelation.verdict}</dd></div>
          <div className="flex gap-3"><dt className="w-20 shrink-0 font-medium text-[var(--text-muted)]">空亡驛馬</dt><dd>{voidDirs ? `空亡在${voidDirs}，該方先緩一緩` : "本時無空亡宮"}{horseDir ? `；驛馬在${horseDir}，利移動出行` : ""}</dd></div>
          <div className="flex gap-3"><dt className="w-20 shrink-0 font-medium text-[var(--text-muted)]">當前宮</dt><dd>{facingMountain.dir}（{facingMountain.name}山 {Math.round(heading)}°，坐{sittingMountain.name}向{facingMountain.name}）· {activeQimenPalace?.door} · {activeQimenPalace?.star} · {activeQimenPalace?.deity} · 天盤{activeQimenPalace?.heavenStem}／地盤{activeQimenPalace?.earthStem}{activeQimenPattern81 ? ` · 格局「${activeQimenPattern81.patternName}」${activeQimenPattern81.tier}` : ""}</dd></div>
          {(activeQimenPalace?.jiXing || activeQimenPalace?.menPo || activeQimenPalace?.ruMu || (activeQimenPalace?.jiuDun?.length ?? 0) > 0) && (
            <div className="flex gap-3"><dt className="w-20 shrink-0 font-medium text-[var(--text-muted)]">刑迫墓遁</dt><dd>{[activeQimenPalace?.jiXing, activeQimenPalace?.menPo, activeQimenPalace?.ruMu, ...(activeQimenPalace?.jiuDun ?? [])].filter(Boolean).join(" · ")}</dd></div>
          )}
          <div className="flex gap-3"><dt className="w-20 shrink-0 font-medium text-[var(--text-muted)]">四柱</dt><dd>{liveQimen.fourPillars.year}年 · {liveQimen.fourPillars.month}月 · {liveQimen.fourPillars.day}日 · {liveQimen.fourPillars.time}時</dd></div>
        </dl>
      </details>
    </div>
  );
}
