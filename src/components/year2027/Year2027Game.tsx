"use client";

import React, { useEffect, useRef, useState } from "react";
import type { TopicCard } from "./Year2027Topics";

/**
 * 《廟口看星》2027 互動 3D 小遊戲：同一座廟埕五個鏡頭。
 * 地面＝東方（太歲燈、天赦日地磚、節氣），天空＝西方（星盤環、逆行暗影）。
 * 個性化規則：每問一題至少改變兩件事——生肖決定點名、派別決定東西方順序、
 * 煩惱決定主線燈與地磚標籤與分享接話、名字上燈籠。判讀全來自真引擎結果，
 * 本元件只做呈現與選句，不改演算法、不給分數、太歲只作一項。
 */

export type Worry = "boss" | "ex" | "money" | "body";
export type Faction = "east" | "west" | "both" | "skeptic";

export interface GameQuery {
  name: string;
  date: string;
  time: string;
  gender: "female" | "male";
  zodiacPick: string;
  faction: Faction;
  worry: Worry;
  follow: string;
}

export interface GameMonth {
  solarApprox: string;
  favorability: string;
  ziweiPalace: string;
  livingLabel: string;
}

export interface GameResult {
  name: string;
  zodiac: string;
  taiSuiTypes: string[];
  months: GameMonth[];
  topics: TopicCard[];
  astroLines: string[];
  retroWindows: { planet: string; start: string; end: string; plain: string }[];
  ziweiPalace: string;
  hdType: string;
  unknownTime: boolean;
  nameRenGe: string;
}

const ZODIACS = ["鼠", "牛", "虎", "兔", "龍", "蛇", "馬", "羊", "猴", "雞", "狗", "豬"];
const TAI_SUI_CALL: Record<string, string> = {
  羊: "屬羊，今年值太歲，先別滑走。",
  牛: "屬牛，今年正沖太歲，先別滑走。",
  狗: "屬狗，今年刑又破，先別滑走。",
  鼠: "屬鼠，今年害太歲，先別滑走。",
};
const FACTIONS: { key: Faction; label: string }[] = [
  { key: "east", label: "安太歲派" },
  { key: "west", label: "水逆派" },
  { key: "both", label: "兩個都怕" },
  { key: "skeptic", label: "都不信，但想看" },
];
const WORRIES: { key: Worry; label: string; topicKey: string; quest: string; ask: string }[] = [
  { key: "boss", label: "老闆", topicKey: "career", quest: "離職信，先存草稿", ask: "你今年最想跟老闆說哪一句？" },
  { key: "ex", label: "前任", topicKey: "love", quest: "把話講清楚", ask: "你今年是想脫單，還是想放下？" },
  { key: "money", label: "存款", topicKey: "money", quest: "年終守護戰", ask: "你今年想先存到哪一筆？" },
  { key: "body", label: "身體", topicKey: "health", quest: "先睡飽再說", ask: "你今年想先把作息救回來嗎？" },
];
const FOLLOWUPS: Record<Worry, string[]> = {
  boss: ["想換工作", "想升遷加薪", "想自己做"],
  ex: ["單身想脫單", "有對象想穩下來", "想放下舊關係"],
  money: ["想存一筆錢", "想增加收入", "先整理支出"],
  body: ["想睡好一點", "想動起來", "想做健康檢查"],
};
const STAGE_NAMES = ["廟門外", "抬頭看星", "點三盞燈", "走地磚", "帶走卡"];
const MASCOT_LINES = [
  "窯小猊守門：選好你的煩惱，今晚這趟就為它走。汪嗚。",
  "玄小狐：上半年別急著證明自己，先看清楚再出手。嚶嗚。",
  "窯小猊：三盞燈我守著，點一盞，翻面看依據。汪嗚。",
  "樞小鶴報時：亮起來的月份就出發，暗的就靠岸休息。嘎咕。",
  "玄小狐：看完了就關掉頁面，好好生活。嚶嗚。",
];
const TIAN_SHE = [2, 4, 5, 7, 9, 12];

const PAPER = "rgb(247,242,232)";
const GOLD = "rgb(223,199,154)";
const CINNABAR = "rgb(220,96,70)";
const CELADON = "rgb(127,181,171)";

function identityLine(months: GameMonth[]): string {
  const push = months.map((m, i) => (m.favorability === "旺運" ? i : -1)).filter((i) => i >= 0);
  const slow = months.filter((m) => m.favorability === "宜守").length;
  if (push.length >= 4 && push[0] >= 5) return "先慢，後順";
  if (push.length >= 4 && push[push.length - 1] <= 6) return "先衝，後收";
  if (push.length >= 5) return "順風的一年";
  if (slow >= 5) return "慢工出細活";
  if (push.length === 0) return "穩穩地走";
  return "有進有退";
}

function worryLine(worry: Worry, follow: string, identity: string): string {
  const late = identity.includes("後順") || identity.includes("順風");
  const base: Record<Worry, string> = {
    boss: late ? "下半年再談位置，上半年先把作品做完。" : "先把手邊的事做完，談判挑順風月。",
    ex: late ? "舊關係先放下，新的人下半年比較進得來。" : "話先講清楚，關係才有下一步。",
    money: late ? "錢不是不進來，是下半年才留得住。" : "先守住支出，順風月再談進帳。",
    body: "作息先排進日曆，身體穩了，其他事才推得動。",
  };
  return follow ? `${base[worry]}（你選了「${follow}」，行動就照這個排。）` : base[worry];
}

/* ---------- 3D 廟埕場景：同一座廟，五個鏡頭 ---------- */

interface SceneProps {
  stage: number;
  months: GameMonth[] | null;
  lit: number;
  selectedMonth: number;
  zodiacPick: string;
}

function TempleScene({ stage, months, lit, selectedMonth, zodiacPick }: SceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef<SceneProps>({ stage, months, lit, selectedMonth, zodiacPick });
  propsRef.current = { stage, months, lit, selectedMonth, zodiacPick };
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        mount.appendChild(renderer.domElement);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.display = "block";
        renderer.domElement.style.touchAction = "pan-y";

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(0x11100e, 18, 42);
        const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 80);

        const ink = new THREE.MeshStandardMaterial({ color: 0x35302a, roughness: 0.9 });
        const inkLight = new THREE.MeshStandardMaterial({ color: 0x4a4238, roughness: 0.85 });
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xa67e3e, roughness: 0.4, metalness: 0.6 });
        const celadonMat = new THREE.MeshStandardMaterial({ color: 0x3a6d66, roughness: 0.7 });
        const paperMat = new THREE.MeshStandardMaterial({ color: 0xf7f2e8, roughness: 0.9 });

        scene.add(new THREE.AmbientLight(0xfff2dd, 1.55));
        const moon = new THREE.DirectionalLight(0xdfe8ff, 1.7);
        moon.position.set(-6, 10, 4);
        scene.add(moon);
        const lanternLight = new THREE.PointLight(0xffb36b, 30, 18, 1.8);
        lanternLight.position.set(0, 3.4, 1.5);
        scene.add(lanternLight);

        // 地面：廟埕石板
        const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0x26221d, roughness: 1 }));
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.02;
        scene.add(ground);
        const grid = new THREE.GridHelper(24, 24, 0xa67e3e, 0x3a352c);
        (grid.material as InstanceType<typeof THREE.Material>).transparent = true;
        (grid.material as InstanceType<typeof THREE.Material>).opacity = 0.22;
        scene.add(grid);

        // 廟門：雙柱、橫樑、屋簷、台階（剪影，不畫神像）
        const gate = new THREE.Group();
        for (const x of [-2.6, 2.6]) {
          const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 4.6, 12), inkLight);
          pillar.position.set(x, 2.3, -4);
          gate.add(pillar);
          const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.35, 12), celadonMat);
          base.position.set(x, 0.18, -4);
          gate.add(base);
        }
        const beam = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.34, 0.4), ink);
        beam.position.set(0, 4.35, -4);
        gate.add(beam);
        const beamGold = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.05, 0.42), goldMat);
        beamGold.position.set(0, 4.14, -4);
        gate.add(beamGold);
        for (const side of [-1, 1]) {
          const slope = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.16, 1.5), ink);
          slope.rotation.z = -side * 0.42;
          slope.position.set(side * 1.72, 5.28, -4);
          gate.add(slope);
          const eave = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.05, 1.52), goldMat);
          eave.rotation.z = -side * 0.42;
          eave.position.set(side * 1.72, 5.18, -4);
          gate.add(eave);
        }
        const ridge = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 0.2), goldMat);
        ridge.position.set(0, 6.05, -4);
        gate.add(ridge);
        for (let i = 0; i < 3; i += 1) {
          const step = new THREE.Mesh(new THREE.BoxGeometry(5.6 - i * 0.7, 0.16, 0.7), inkLight);
          step.position.set(0, 0.08 + i * 0.16, -3.1 + i * 0.32);
          gate.add(step);
        }
        gate.position.y = 0.55;
        scene.add(gate);

        // 三盞燈籠（第三關點亮）
        const lanterns: InstanceType<typeof THREE.Mesh>[] = [];
        const lanternMats: InstanceType<typeof THREE.MeshStandardMaterial>[] = [];
        [-1.7, 0, 1.7].forEach((x, i) => {
          const mat = new THREE.MeshStandardMaterial({
            color: 0xf7f2e8, roughness: 0.6,
            emissive: i === 1 ? 0xdc6046 : 0xffb36b, emissiveIntensity: 0.55,
          });
          const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16), mat);
          lamp.scale.y = 1.18;
          lamp.position.set(x, 3.45, -3.55);
          scene.add(lamp);
          lanterns.push(lamp);
          lanternMats.push(mat);
          const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.62, 6), goldMat);
          cord.position.set(x, 3.95, -3.55);
          scene.add(cord);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.07, 12), goldMat);
          cap.position.set(x, 3.86, -3.55);
          scene.add(cap);
        });

        // 天空：星盤環＋行星＋星塵（西方）
        const sky = new THREE.Group();
        sky.position.set(0, 7.6, -7);
        sky.rotation.x = 0.9;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.022, 8, 96), goldMat);
        sky.add(ring);
        const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.014, 8, 96), celadonMat);
        sky.add(ring2);
        for (let i = 0; i < 12; i += 1) {
          const a = (i / 12) * Math.PI * 2;
          const tick = new THREE.Mesh(new THREE.SphereGeometry(i % 3 === 0 ? 0.075 : 0.045, 10, 10),
            i === 0 ? new THREE.MeshStandardMaterial({ color: 0xdc6046, emissive: 0xdc6046, emissiveIntensity: 0.9 }) : paperMat);
          tick.position.set(Math.cos(a) * 3.6, Math.sin(a) * 3.6, 0);
          sky.add(tick);
        }
        const jupiter = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 18),
          new THREE.MeshStandardMaterial({ color: 0xdfc79a, emissive: 0xa67e3e, emissiveIntensity: 0.45, roughness: 0.5 }));
        jupiter.position.set(2.7, 0, 0);
        sky.add(jupiter);
        const saturn = new THREE.Group();
        const saturnBall = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 18),
          new THREE.MeshStandardMaterial({ color: 0x7fb5ab, emissive: 0x3a6d66, emissiveIntensity: 0.4, roughness: 0.5 }));
        saturn.add(saturnBall);
        const saturnRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.03, 8, 40), goldMat);
        saturnRing.rotation.x = 1.2;
        saturn.add(saturnRing);
        saturn.position.set(-2.7, 0, 0);
        sky.add(saturn);
        scene.add(sky);

        const starGeo = new THREE.BufferGeometry();
        const starPos = new Float32Array(420 * 3);
        for (let i = 0; i < 420; i += 1) {
          starPos[i * 3] = (Math.sin(i * 127.1) * 0.5 + Math.sin(i * 311.7) * 0.5) * 22;
          starPos[i * 3 + 1] = 4 + Math.abs(Math.sin(i * 74.7)) * 13;
          starPos[i * 3 + 2] = -8 - Math.abs(Math.cos(i * 43.3)) * 12;
        }
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
        const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xf7f2e8, size: 0.055, transparent: true, opacity: 0.85 }));
        scene.add(stars);

        // 十二月地磚（東方曆）
        const tiles: InstanceType<typeof THREE.Mesh>[] = [];
        const tileMats: InstanceType<typeof THREE.MeshStandardMaterial>[] = [];
        for (let i = 0; i < 12; i += 1) {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const mat = new THREE.MeshStandardMaterial({ color: 0x4a4238, roughness: 0.8, emissive: 0x000000, emissiveIntensity: 0 });
          const tile = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.09, 1.06), mat);
          tile.position.set((col - 1.5) * 1.24, 0.045, 1.9 - row * 1.24);
          scene.add(tile);
          tiles.push(tile);
          tileMats.push(mat);
          const edge = new THREE.LineSegments(
            new THREE.EdgesGeometry(tile.geometry),
            new THREE.LineBasicMaterial({ color: 0xa67e3e, transparent: true, opacity: 0.55 })
          );
          edge.position.copy(tile.position);
          scene.add(edge);
        }

        // 玩家標記：金色小鶴影（圓錐＋球）
        const marker = new THREE.Group();
        const body = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 12),
          new THREE.MeshStandardMaterial({ color: 0xf7f2e8, emissive: 0xdfc79a, emissiveIntensity: 0.35 }));
        body.position.y = 0.42;
        marker.add(body);
        const crown = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0xdc6046, emissive: 0xdc6046, emissiveIntensity: 0.8 }));
        crown.position.y = 0.74;
        marker.add(crown);
        marker.position.set(0, 0, 3.4);
        scene.add(marker);

        const CAMS: { pos: [number, number, number]; look: [number, number, number] }[] = [
          { pos: [0, 2.2, 6.6], look: [0, 2.9, -4] },
          { pos: [0, 1.1, 5.6], look: [0, 6.4, -7] },
          { pos: [0, 2.9, 3.4], look: [0, 3.2, -3.8] },
          { pos: [0, 6.8, 5.8], look: [0, 0, 0.4] },
          { pos: [0, 2.4, 6.4], look: [0, 3.1, -4] },
        ];
        camera.position.set(...CAMS[0].pos);
        const lookTarget = new THREE.Vector3(...CAMS[0].look);
        let azimuth = 0;
        let dragging = false;
        let lastX = 0;
        const onDown = (e: PointerEvent) => { dragging = true; lastX = e.clientX; };
        const onMove = (e: PointerEvent) => {
          if (!dragging) return;
          azimuth = Math.max(-0.55, Math.min(0.55, azimuth + (e.clientX - lastX) * 0.0035));
          lastX = e.clientX;
        };
        const onUp = () => { dragging = false; };
        renderer.domElement.addEventListener("pointerdown", onDown);
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);

        const resize = () => {
          const w = mount.clientWidth || 360;
          const h = mount.clientHeight || 600;
          renderer.setSize(w, h, false);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(mount);

        let raf = 0;
        let last = 0;
        let visible = true;
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
        io.observe(mount);
        const clockStart = performance.now();
        const tick = (now: number) => {
          raf = requestAnimationFrame(tick);
          if (!visible || document.hidden) return;
          if (now - last < 33) return;
          last = now;
          const t = reduced ? 0 : (now - clockStart) / 1000;
          const p = propsRef.current;
          const cam = CAMS[Math.min(p.stage, 4)];
          const sway = reduced ? 0 : Math.sin(t * 0.35) * 0.22;
          const targetPos = new THREE.Vector3(cam.pos[0] + Math.sin(azimuth) * 4 + sway, cam.pos[1], cam.pos[2] - Math.abs(azimuth) * 1.2);
          camera.position.lerp(targetPos, reduced ? 1 : 0.045);
          lookTarget.lerp(new THREE.Vector3(...cam.look), reduced ? 1 : 0.05);
          camera.lookAt(lookTarget);
          sky.rotation.z = t * 0.05;
          jupiter.position.set(Math.cos(t * 0.22) * 2.7, Math.sin(t * 0.22) * 2.7, 0);
          saturn.position.set(Math.cos(-t * 0.14 + 3.1) * 2.7, Math.sin(-t * 0.14 + 3.1) * 2.7, 0);
          lanterns.forEach((lamp, i) => {
            lamp.position.y = 3.45 + (reduced ? 0 : Math.sin(t * 1.3 + i * 2.1) * 0.045);
            const on = p.stage >= 2 ? i < p.lit : p.zodiacPick !== "";
            lanternMats[i].emissiveIntensity += ((on ? 1.15 : 0.22) - lanternMats[i].emissiveIntensity) * 0.08;
          });
          lanternLight.intensity = 22 + (reduced ? 0 : Math.sin(t * 2.2) * 3.5);
          tiles.forEach((tile, i) => {
            const m = p.months?.[i];
            const fav = m?.favorability;
            const color = !m ? 0x2c2822 : fav === "旺運" ? 0xdc6046 : fav === "宜守" ? 0xa67e3e : 0x3a6d66;
            tileMats[i].color.setHex(color);
            const isSel = p.stage === 3 && p.selectedMonth === i;
            const targetY = isSel ? 0.24 : 0.045;
            tile.position.y += (targetY - tile.position.y) * 0.12;
            tileMats[i].emissive.setHex(color);
            tileMats[i].emissiveIntensity = isSel ? 0.55 : m ? 0.16 : 0;
          });
          const sel = p.stage === 3 ? tiles[p.selectedMonth] : null;
          const markerTarget = sel
            ? new THREE.Vector3(sel.position.x, 0.15 + (reduced ? 0 : Math.abs(Math.sin(t * 2.4)) * 0.12), sel.position.z)
            : new THREE.Vector3(0, reduced ? 0 : Math.abs(Math.sin(t * 2)) * 0.06, 3.4);
          marker.position.lerp(markerTarget, 0.09);
          renderer.render(scene, camera);
          if (reduced) cancelAnimationFrame(raf);
        };
        raf = requestAnimationFrame(tick);

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          io.disconnect();
          renderer.domElement.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          renderer.dispose();
          mount.removeChild(renderer.domElement);
        };
      } catch {
        if (!disposed) setFailed(true);
      }
    })();
    return () => { disposed = true; cleanup(); };
  }, []);

  if (failed) {
    return (
      <div aria-hidden="true" className="absolute inset-0" style={{
        background: "radial-gradient(60% 42% at 50% 18%, rgba(223,199,154,0.28), transparent 65%), linear-gradient(180deg, rgb(17,16,14), rgb(28,26,22) 55%, rgb(23,21,18))",
      }} />
    );
  }
  return <div ref={mountRef} aria-hidden="true" className="absolute inset-0 cursor-grab active:cursor-grabbing" />;
}

/* ---------- 遊戲本體 ---------- */

interface GameProps {
  result: GameResult | null;
  casting: number;
  error: string;
  onQuery: (q: GameQuery) => void;
  onReset: () => void;
  onDownloadIcs: () => void;
  onDownloadCard: () => void;
}

export function Year2027Game({ result, casting, error, onQuery, onReset, onDownloadIcs, onDownloadCard }: GameProps) {
  const [stage, setStage] = useState(0);
  const [zodiacPick, setZodiacPick] = useState("");
  const [faction, setFaction] = useState<Faction>("both");
  const [worry, setWorry] = useState<Worry | null>(null);
  const [follow, setFollow] = useState("");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState<"female" | "male">("female");
  const [litTopics, setLitTopics] = useState<string[]>([]);
  const [openTopic, setOpenTopic] = useState<string | null>(null);
  const [selectedMonth, setSelectedMonth] = useState(0);
  const [visitedMonths, setVisitedMonths] = useState<number[]>([]);
  const [hideName, setHideName] = useState(false);
  const [tone, setTone] = useState<"playful" | "serious" | "invite">("playful");
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result) {
      setStage(1);
      setLitTopics([]);
      setOpenTopic(null);
      setVisitedMonths([]);
      const firstPush = result.months.findIndex((m) => m.favorability === "旺運");
      setSelectedMonth(firstPush >= 0 ? firstPush : 0);
    }
  }, [result]);

  const worryDef = WORRIES.find((w) => w.key === worry) ?? WORRIES[0];
  const validName = name.trim().length >= 1 && name.trim().length <= 24;
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));
  const canStart = Boolean(zodiacPick && worry && validName && validDate && casting < 0);
  const identity = result ? identityLine(result.months) : "";
  const mainTopics = result
    ? [...result.topics.filter((t) => ["love", "money", "career"].includes(t.key))]
        .sort((a, b) => (a.key === worryDef.topicKey ? -1 : b.key === worryDef.topicKey ? 1 : 0))
    : [];
  const sideTopics = result?.topics.filter((t) => !["love", "money", "career"].includes(t.key)) ?? [];
  const pushList = result?.months.map((m, i) => (m.favorability === "旺運" ? `${i + 1}月` : "")).filter(Boolean).join("、") ?? "";
  const slowList = result?.months.map((m, i) => (m.favorability === "宜守" ? `${i + 1}月` : "")).filter(Boolean).join("、") ?? "";
  const taiLine = result
    ? result.taiSuiTypes.length
      ? `東邊說：${result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、")}，變動多一點。安太歲歸安太歲，日子自己過。`
      : "東邊說：今年沒被太歲點名，節奏自己排。"
    : "";
  const westLine = result
    ? `西邊說：${result.astroLines[0] ?? "行星慢慢走"}；水逆那幾週適合回頭整理舊帳。`
    : "";
  const eastWest = faction === "west" ? [westLine, taiLine] : [taiLine, westLine];

  const go = (n: number) => {
    setStage(Math.min(4, Math.max(0, n)));
    rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const start = () => {
    if (!canStart || !worry) return;
    onQuery({ name: name.trim(), date, time, gender, zodiacPick, faction, worry, follow });
  };

  const shareText = () => {
    if (!result) return "";
    const who = hideName ? `屬${result.zodiac}` : `${result.name}・屬${result.zodiac}`;
    const main = mainTopics[0];
    const lines: Record<typeof tone, string> = {
      playful: `查完了，我的 2027 是「${identity}」。\n${worryDef.quest}是我的主線，順風月在${main?.pushMonths || pushList || "日常月"}。\n${worryDef.ask}`,
      serious: `${who}，2027「${identity}」。\n推進月：${pushList || "日常居多"}；先慢一點：${slowList || "無明顯慢行月"}。\n命盤看的是季節，日子要自己過。`,
      invite: `2027 你是哪一派？安太歲派／水逆派／兩個都怕／都不信，但想看。\n我是「${identity}」，主線是${worryDef.quest}。\n${worryDef.ask}`,
    };
    return `${lines[tone]}\n免費查你的 2027：https://www.genshu.app/2027`;
  };

  const copyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const chip = (active: boolean) =>
    `min-h-[44px] touch-manipulation select-none rounded-full border px-3.5 text-[14.5px] transition-transform active:scale-95 ${
      active ? "font-medium" : ""
    }`;
  const chipStyle = (active: boolean): React.CSSProperties => ({
    borderColor: active ? CINNABAR : "rgba(223,199,154,0.4)",
    background: active ? CINNABAR : "rgba(17,16,14,0.55)",
    color: PAPER,
  });
  const panelStyle: React.CSSProperties = {
    background: "linear-gradient(180deg, rgba(17,16,14,0.94), rgb(17,16,14))",
    borderTop: "1px solid rgba(223,199,154,0.35)",
    color: PAPER,
    backdropFilter: "blur(10px)",
  };

  return (
    <div
      ref={rootRef}
      className="relative scroll-mt-20 overflow-hidden border"
      style={{ borderColor: "rgba(166,126,62,0.5)", background: "rgb(17,16,14)", color: PAPER }}
      aria-label="2027 廟口看星互動遊戲"
    >
      <div className="relative h-[300px] shrink-0 overflow-hidden min-[480px]:h-[340px] sm:h-[380px]">
      <TempleScene
        stage={stage}
        months={result?.months ?? null}
        lit={litTopics.length}
        selectedMonth={selectedMonth}
        zodiacPick={zodiacPick}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{
        background: "linear-gradient(180deg, rgba(17,16,14,0.42), transparent 30%, transparent 58%, rgba(17,16,14,0.5))",
      }} />

      {/* HUD */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between px-4 pt-4 sm:px-6">
        <div>
          <p className="text-[12.5px] font-medium tracking-[0.42em]" style={{ color: GOLD }}>GENSHU</p>
          <p className="font-serif-editorial mt-1 text-[15px] tracking-[0.2em]">廟口看星・2027</p>
        </div>
        <div className="text-right" aria-label={`第 ${stage + 1} 關，共 5 關`}>
          <p className="font-serif-editorial text-[15px] tracking-[0.3em]" style={{ color: GOLD }}>
            {["壹", "貳", "參", "肆", "伍"][stage]}／五
          </p>
          <p className="mt-1.5 flex justify-end gap-1.5" aria-hidden="true">
            {STAGE_NAMES.map((s, i) => (
              <span key={s} className="h-1.5 w-4 rounded-full" style={{ background: i <= stage ? CINNABAR : "rgba(247,242,232,0.28)" }} />
            ))}
          </p>
          <p className="mt-1 text-[12.5px]" style={{ color: "rgba(247,242,232,0.75)" }}>{STAGE_NAMES[stage]}</p>
        </div>
      </div>

      {/* 名字燈籠 */}
      {name.trim() ? (
        <div aria-hidden="true" className="absolute right-4 top-24 grid h-24 w-11 place-items-center rounded-full border sm:right-8"
          style={{ borderColor: "rgba(223,199,154,0.65)", background: "radial-gradient(circle at 50% 42%, rgba(255,179,107,0.5), rgba(220,96,70,0.28) 70%)" }}>
          <span className="font-serif-editorial max-h-20 overflow-hidden text-[15px] font-medium leading-tight" style={{ writingMode: "vertical-rl", color: PAPER }}>
            {name.trim().slice(0, 6)}
          </span>
        </div>
      ) : null}

      {/* 起盤中 */}
      {casting >= 0 ? (
        <div className="absolute inset-0 grid place-items-center px-6 text-center" style={{ background: "rgba(17,16,14,0.45)" }}>
          <div>
            <p className="font-serif-editorial text-[26px] font-medium">正在對你的 2027</p>
            <p className="mt-3 text-[15px]" style={{ color: GOLD }}>
              {["八字流月排進地磚…", "紫微流年點燈…", "行星走到哪裡…", "人類圖閘門亮起…", "太歲燈確認…"][Math.min(casting, 4)]}
            </p>
            <p className="mx-auto mt-5 h-1 w-44 overflow-hidden rounded-full" style={{ background: "rgba(247,242,232,0.22)" }}>
              <span className="block h-full rounded-full transition-all duration-500" style={{ width: `${(casting + 1) * 20}%`, background: CINNABAR }} />
            </p>
          </div>
        </div>
      ) : null}

      </div>

      {/* 第一關：廟門外，先玩再填 */}
      {stage === 0 ? (
        <section className="relative px-4 pb-6 pt-5 sm:px-6" style={panelStyle} aria-label="選角">
          <h2 className="font-serif-editorial text-[30px] font-medium leading-tight">安太歲，也看水逆</h2>
          <p className="mt-1.5 text-[15px] leading-relaxed" style={{ color: "rgba(247,242,232,0.86)" }}>
            羊、牛、狗、鼠先別滑走——其他人也別急，你的 2027 也有戲。90 秒玩完，免費不用註冊。
          </p>
          <p className="mt-4 text-[13px] font-medium tracking-[0.24em]" style={{ color: GOLD }}>壹・你屬什麼</p>
          <div className="mt-2 grid grid-cols-6 gap-1.5" role="group" aria-label="選生肖">
            {ZODIACS.map((z) => (
              <button key={z} type="button" aria-pressed={zodiacPick === z} onClick={() => setZodiacPick(z)}
                className="font-serif-editorial min-h-[44px] touch-manipulation rounded-full border text-[16px] transition-transform active:scale-95"
                style={chipStyle(zodiacPick === z)}>
                {z}
              </button>
            ))}
          </div>
          {zodiacPick ? (
            <p className="mt-2 text-[14px]" style={{ color: CELADON }} role="status">
              {TAI_SUI_CALL[zodiacPick] ?? `屬${zodiacPick}，今年沒被太歲點名，但有自己的題目。`}
              <span style={{ color: "rgba(247,242,232,0.65)" }}>（立春換年，查完以生日定案）</span>
            </p>
          ) : null}
          <p className="mt-4 text-[13px] font-medium tracking-[0.24em]" style={{ color: GOLD }}>貳・你是哪一派</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="選派別">
            {FACTIONS.map((f) => (
              <button key={f.key} type="button" aria-pressed={faction === f.key} onClick={() => setFaction(f.key)}
                className={chip(faction === f.key)} style={chipStyle(faction === f.key)}>
                {f.label}
              </button>
            ))}
          </div>
          <p className="mt-4 text-[13px] font-medium tracking-[0.24em]" style={{ color: GOLD }}>參・你今年最卡哪件</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="選最卡哪件">
            {WORRIES.map((w) => (
              <button key={w.key} type="button" aria-pressed={worry === w.key}
                onClick={() => { setWorry(w.key); setFollow(""); }}
                className={chip(worry === w.key)} style={chipStyle(worry === w.key)}>
                {w.label}
              </button>
            ))}
          </div>
          {worry ? (
            <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="再選細一點">
              {FOLLOWUPS[worry].map((f) => (
                <button key={f} type="button" aria-pressed={follow === f} onClick={() => setFollow(follow === f ? "" : f)}
                  className={chip(follow === f)} style={chipStyle(follow === f)}>
                  {f}
                </button>
              ))}
            </div>
          ) : null}
          <p className="mt-4 text-[13px] font-medium tracking-[0.24em]" style={{ color: GOLD }}>肆・名字刻上燈籠，生日定節奏</p>
          <div className="mt-2 grid grid-cols-1 gap-3 min-[520px]:grid-cols-2">
            <label className="block min-w-0">
              <span className="text-[13px]" style={{ color: "rgba(247,242,232,0.75)" }}>名字或暱稱</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={24} autoComplete="off"
                placeholder="例如：小安" className="mt-1 box-border min-h-[48px] w-full min-w-0 max-w-full border bg-transparent px-3 text-base outline-none"
                style={{ borderColor: "rgba(223,199,154,0.45)", color: PAPER }} />
            </label>
            <label className="block min-w-0">
              <span className="text-[13px]" style={{ color: "rgba(247,242,232,0.75)" }}>出生日期</span>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                className="mt-1 box-border min-h-[48px] w-full min-w-0 max-w-full appearance-none border bg-transparent px-3 text-base outline-none [color-scheme:dark]"
                style={{ borderColor: "rgba(223,199,154,0.45)", color: PAPER }} />
            </label>
            <label className="block min-w-0">
              <span className="text-[13px]" style={{ color: "rgba(247,242,232,0.75)" }}>出生時間（可不填）</span>
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)}
                className="mt-1 box-border min-h-[48px] w-full min-w-0 max-w-full appearance-none border bg-transparent px-3 text-base outline-none [color-scheme:dark]"
                style={{ borderColor: "rgba(223,199,154,0.45)", color: PAPER }} />
            </label>
            <div className="min-w-0">
              <span className="text-[13px]" style={{ color: "rgba(247,242,232,0.75)" }}>排盤用性別</span>
              <div className="mt-1 grid grid-cols-2 gap-1.5" role="group" aria-label="排盤用性別">
                {([["female", "女"], ["male", "男"]] as const).map(([g, label]) => (
                  <button key={g} type="button" aria-pressed={gender === g} onClick={() => setGender(g)}
                    className="min-h-[48px] touch-manipulation border text-[15px]" style={chipStyle(gender === g)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {error ? <p className="mt-3 text-[14px]" style={{ color: CINNABAR }} role="alert">{error}</p> : null}
          <button type="button" disabled={!canStart} onClick={start}
            className="font-serif-editorial mt-4 min-h-[54px] w-full touch-manipulation text-[18px] font-medium tracking-[0.14em] transition-transform active:scale-[0.98] disabled:opacity-45"
            style={{ background: CINNABAR, color: PAPER }}>
            {casting >= 0 ? "對曆中…" : !zodiacPick ? "先選你的生肖" : !worry ? "再選你最卡哪件" : !validName ? "寫下名字或暱稱" : !validDate ? "填出生日期" : "開始查我的 2027"}
          </button>
          <p className="mt-2.5 text-center text-[13px]" style={{ color: "rgba(247,242,232,0.65)" }}>
            資料不離開這台裝置・{MASCOT_LINES[0]}
          </p>
        </section>
      ) : null}

      {/* 第二關：抬頭 */}
      {result && stage === 1 ? (
        <section className="relative px-4 pb-6 pt-5 sm:px-6" style={panelStyle} aria-label="抬頭看星">
          <p className="text-[13px]" style={{ color: "rgba(247,242,232,0.75)" }}>
            {hideName ? `屬${result.zodiac}` : `${result.name}・屬${result.zodiac}`}，你的 2027 是
          </p>
          <h2 className="font-serif-editorial mt-1 text-[44px] font-medium leading-tight sm:text-[56px]">{identity}</h2>
          <p className="mt-2 max-w-xl text-[16px] leading-relaxed">{worryLine(worryDef.key, follow, identity)}</p>
          <div className="mt-3 space-y-1.5 text-[14.5px] leading-relaxed" style={{ color: "rgba(247,242,232,0.88)" }}>
            {eastWest.map((line) => <p key={line}>{line}</p>)}
          </div>
          {result.unknownTime ? (
            <p className="mt-2 text-[13px]" style={{ color: GOLD }}>出生時間未填，上升與宮位只作參考，不假裝精確。</p>
          ) : null}
          <p className="mt-3 text-[14px]" style={{ color: CELADON }}>{MASCOT_LINES[1]}</p>
          <NavRow onBack={() => { onReset(); setStage(0); }} backLabel="重新選角" onNext={() => go(2)} nextLabel="點三盞燈" />
        </section>
      ) : null}

      {/* 第三關：點三盞燈 */}
      {result && stage === 2 ? (
        <section className="relative px-4 pb-6 pt-5 sm:px-6" style={panelStyle} aria-label="點三盞燈">
          <h2 className="font-serif-editorial text-[26px] font-medium">今年，先接哪一件？</h2>
          <p className="mt-1 text-[14px]" style={{ color: CELADON }}>{MASCOT_LINES[2]}</p>
          <div className="mt-4 grid grid-cols-3 gap-1.5 min-[520px]:gap-2">
            {mainTopics.map((t, i) => {
              const isMain = t.key === worryDef.topicKey;
              const lit = litTopics.includes(t.key);
              return (
                <button key={t.key} type="button" aria-pressed={openTopic === t.key}
                  onClick={() => {
                    setOpenTopic(openTopic === t.key ? null : t.key);
                    if (!lit) setLitTopics([...litTopics, t.key]);
                  }}
                  className="min-w-0 touch-manipulation border px-2 pb-3 pt-2 text-left transition-transform active:scale-[0.97] min-[520px]:px-2.5"
                  style={{
                    borderColor: isMain ? CINNABAR : "rgba(223,199,154,0.4)",
                    background: lit ? "rgba(220,96,70,0.16)" : "rgba(17,16,14,0.5)",
                    transform: isMain ? "translateY(-6px)" : undefined,
                    color: PAPER,
                  }}>
                  <span aria-hidden="true" className="mx-auto grid h-12 w-10 place-items-center rounded-full border font-serif-editorial text-[16px] font-medium"
                    style={{
                      borderColor: "rgba(223,199,154,0.7)",
                      background: lit ? "radial-gradient(circle at 50% 42%, rgba(255,179,107,0.85), rgba(220,96,70,0.45) 72%)" : "rgba(247,242,232,0.08)",
                      color: PAPER,
                    }}>
                    {t.key === "love" ? "緣" : t.key === "money" ? "財" : "業"}
                  </span>
                  <span className="mt-2 block text-[13px]" style={{ color: isMain ? CINNABAR : GOLD }}>
                    {isMain ? "你的主線" : `支線・${t.title}`}
                  </span>
                  <span className="font-serif-editorial mt-0.5 block text-[15.5px] font-medium leading-snug">
                    {isMain ? worryDef.quest : t.title}
                  </span>
                  <span className="mt-1.5 block text-[13.5px] leading-relaxed" style={{ color: "rgba(247,242,232,0.86)" }}>{t.conclusion}</span>
                  <span className="mt-2 inline-block rounded-full border px-2 py-0.5 text-[12.5px]" style={{ borderColor: "rgba(223,199,154,0.55)", color: GOLD }}>
                    順風 {t.pushMonths || "日常月"}
                  </span>
                  <span className="sr-only">第 {i + 1} 盞燈，點開看依據</span>
                </button>
              );
            })}
          </div>
          {openTopic ? (() => {
            const t = mainTopics.find((x) => x.key === openTopic);
            if (!t) return null;
            return (
              <div className="mt-3 border px-3.5 py-3" style={{ borderColor: "rgba(223,199,154,0.4)", background: "rgba(17,16,14,0.55)" }} role="status">
                <p className="text-[15px] leading-relaxed"><span style={{ color: GOLD }}>先做這件：</span>{t.action}</p>
                <details className="mt-2">
                  <summary className="min-h-[40px] cursor-pointer text-[14px]" style={{ color: CELADON }}>依據在這裡（東西方並列標來源）</summary>
                  <ul className="mt-1 space-y-1.5 text-[13.5px] leading-relaxed" style={{ color: "rgba(247,242,232,0.85)" }}>
                    {t.evidence.map((e, i) => (
                      <li key={i}><span style={{ color: GOLD }}>{e.system}：</span>{e.text}</li>
                    ))}
                  </ul>
                  {t.key === "money" ? <p className="mt-2 text-[13px]" style={{ color: "rgba(247,242,232,0.65)" }}>節奏參考，不構成投資建議。</p> : null}
                </details>
              </div>
            );
          })() : (
            <p className="mt-3 text-[14px]" style={{ color: "rgba(247,242,232,0.75)" }}>點一盞燈，先看你的主線。</p>
          )}
          <p className="mt-3 text-[13.5px]" style={{ color: "rgba(247,242,232,0.7)" }}>
            支線小燈：{sideTopics.map((t) => t.title).join("・")}，查完主線再慢慢看。
          </p>
          <NavRow onBack={() => go(1)} backLabel="抬頭" onNext={() => go(3)} nextLabel="走地磚" />
        </section>
      ) : null}

      {/* 第四關：走地磚 */}
      {result && stage === 3 ? (
        <section className="relative px-4 pb-6 pt-5 sm:px-6" style={panelStyle} aria-label="走地磚">
          <h2 className="font-serif-editorial text-[26px] font-medium">一關一關，走完 2027</h2>
          <p className="mt-1 text-[14px]" style={{ color: CELADON }}>{MASCOT_LINES[3]}</p>
          <div className="mt-3 grid grid-cols-4 gap-1.5" role="group" aria-label="十二個月地磚">
            {result.months.map((m, i) => {
              const month = i + 1;
              const event = month === 2 ? "立春" : TIAN_SHE.includes(month) ? "天赦日" : result.retroWindows.some((w) => Number(w.start.split("/")[0]) === month) ? "水逆" : "";
              const color = m.favorability === "旺運" ? CINNABAR : m.favorability === "宜守" ? GOLD : CELADON;
              return (
                <button key={month} type="button" aria-pressed={selectedMonth === i}
                  onClick={() => {
                    setSelectedMonth(i);
                    if (!visitedMonths.includes(i)) setVisitedMonths([...visitedMonths, i]);
                  }}
                  className="min-h-[58px] touch-manipulation border px-1 py-1.5 text-center transition-transform active:scale-95"
                  style={{
                    borderColor: selectedMonth === i ? PAPER : "rgba(223,199,154,0.35)",
                    background: selectedMonth === i ? "rgba(247,242,232,0.14)" : "rgba(17,16,14,0.5)",
                    color: PAPER,
                  }}>
                  <span className="font-serif-editorial block text-[17px] font-medium" style={{ color }}>{month}月</span>
                  <span className="block text-[12.5px]" style={{ color: "rgba(247,242,232,0.75)" }}>
                    {event || (m.favorability === "旺運" ? "推進" : m.favorability === "宜守" ? "慢行" : "日常")}
                  </span>
                </button>
              );
            })}
          </div>
          {(() => {
            const m = result.months[selectedMonth];
            const month = selectedMonth + 1;
            const eventLine = month === 2
              ? "2 月 4 日立春交棒，生肖從這天換年；2 月 28 日天赦日，老一輩說適合重新開始。"
              : TIAN_SHE.includes(month)
                ? "這個月有天赦日，老一輩說適合重新開始——重開一件事，先跟自己和解。"
                : result.retroWindows.some((w) => Number(w.start.split("/")[0]) === month)
                  ? "水逆在這個月開始：合約與訊息回頭檢查，別急著簽新的。"
                  : m.favorability === "旺運"
                    ? `順風月，${worryDef.label}的事適合往前推一步。`
                    : m.favorability === "宜守"
                      ? `慢行月，${worryDef.label}的事先整理，不硬衝。`
                      : "日常月，照原定節奏走就好。";
            return (
              <p className="mt-3 text-[15.5px] leading-relaxed" role="status">
                <span className="font-serif-editorial font-medium" style={{ color: GOLD }}>{month}月</span>
                <span className="ml-2">{eventLine}</span>
                <span className="mt-1 block text-[13.5px]" style={{ color: "rgba(247,242,232,0.7)" }}>
                  紫微流月主題：{m.ziweiPalace}・活盤節奏：{m.livingLabel}
                </span>
              </p>
            );
          })()}
          <NavRow onBack={() => go(2)} backLabel="點燈" onNext={() => go(4)} nextLabel="拿通關卡" />
        </section>
      ) : null}

      {/* 第五關：帶走卡 */}
      {result && stage === 4 ? (
        <section className="relative px-4 pb-6 pt-5 sm:px-6" style={panelStyle} aria-label="帶走卡">
          <h2 className="font-serif-editorial text-[26px] font-medium">2027 地圖，拿到手了</h2>
          <p className="mt-1 text-[14px]" style={{ color: CELADON }}>{MASCOT_LINES[4]}</p>
          <div className="relative mt-4 border px-4 py-4" style={{ borderColor: "rgba(223,199,154,0.65)", background: "rgba(247,242,232,0.06)" }}>
            <p className="text-[13px] tracking-[0.3em]" style={{ color: GOLD }}>GENSHU・2027 通關卡</p>
            <p className="font-serif-editorial mt-2 text-[30px] font-medium leading-tight">{identity}</p>
            <p className="mt-1.5 pr-14 text-[15px]">
              {hideName ? `屬${result.zodiac}` : `${result.name}・屬${result.zodiac}`}・主線《{worryDef.quest}》
            </p>
            <p className="mt-2 pr-14 text-[14.5px] leading-relaxed" style={{ color: "rgba(247,242,232,0.88)" }}>
              推進月：{pushList || "日常居多"}／先慢一點：{slowList || "無明顯慢行月"}
            </p>
            <p className="mt-1 pr-14 text-[13.5px]" style={{ color: "rgba(247,242,232,0.7)" }}>
              姓名印記：{result.nameRenGe}・人類圖{result.hdType}，行動說法在依據裡。
              {visitedMonths.length ? `你剛剛最在意 ${visitedMonths.map((i) => `${i + 1}月`).join("、")}，記得先守住慢行月。` : ""}
            </p>
            <span aria-hidden="true" className="font-serif-editorial absolute bottom-3 right-3 grid h-12 w-12 place-items-center text-[13px] font-medium leading-tight"
              style={{ background: "rgb(178,58,36)", color: PAPER }}>
              玄樞<br />之印
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="分享語氣">
            {([["playful", "自嘲版"], ["serious", "認真版"], ["invite", "邀朋友版"]] as const).map(([t, label]) => (
              <button key={t} type="button" aria-pressed={tone === t} onClick={() => setTone(t)}
                className={chip(tone === t)} style={chipStyle(tone === t)}>
                {label}
              </button>
            ))}
            <button type="button" aria-pressed={hideName} onClick={() => setHideName(!hideName)}
              className={chip(hideName)} style={chipStyle(hideName)}>
              {hideName ? "名字已隱藏" : "隱藏名字"}
            </button>
          </div>
          <p className="mt-3 whitespace-pre-line border px-3.5 py-3 text-[14.5px] leading-relaxed"
            style={{ borderColor: "rgba(223,199,154,0.35)", background: "rgba(17,16,14,0.55)" }}>
            {shareText()}
          </p>
          <div className="mt-3 grid grid-cols-3 gap-1.5 [&>button]:min-w-0 [&>button]:px-1 [&>button]:leading-tight">
            <button type="button" onClick={copyShare} className="min-h-[50px] touch-manipulation text-[15px] font-medium transition-transform active:scale-[0.97]"
              style={{ background: CINNABAR, color: PAPER }}>
              {copied ? "複製好了" : "複製貼文"}
            </button>
            <button type="button" onClick={onDownloadCard} className="min-h-[50px] touch-manipulation border text-[15px] transition-transform active:scale-[0.97]"
              style={{ borderColor: "rgba(223,199,154,0.6)", color: PAPER }}>
              下載分享卡
            </button>
            <button type="button" onClick={onDownloadIcs} className="min-h-[50px] touch-manipulation border text-[15px] transition-transform active:scale-[0.97]"
              style={{ borderColor: "rgba(223,199,154,0.6)", color: PAPER }}>
              寫進行事曆
            </button>
          </div>
          <p className="mt-3 text-center text-[14px]" style={{ color: "rgba(247,242,232,0.8)" }}>
            看完命盤，關掉頁面，好好生活。
          </p>
          <NavRow onBack={() => go(3)} backLabel="走地磚" onNext={() => { onReset(); setStage(0); }} nextLabel="再玩一次" />
        </section>
      ) : null}
    </div>
  );
}

function NavRow({ onBack, backLabel, onNext, nextLabel }: {
  onBack: () => void; backLabel: string; onNext: () => void; nextLabel: string;
}) {
  return (
    <div className="mt-4 flex items-center justify-between gap-2">
      <button type="button" onClick={onBack}
        className="min-h-[48px] touch-manipulation border px-5 text-[15px] transition-transform active:scale-95"
        style={{ borderColor: "rgba(223,199,154,0.5)", color: PAPER }}>
        ← {backLabel}
      </button>
      <button type="button" onClick={onNext}
        className="font-serif-editorial min-h-[48px] touch-manipulation px-6 text-[16px] font-medium tracking-[0.1em] transition-transform active:scale-95"
        style={{ background: CINNABAR, color: PAPER }}>
        {nextLabel} →
      </button>
    </div>
  );
}
