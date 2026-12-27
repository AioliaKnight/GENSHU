"use client";

import React, { useEffect, useRef, useState } from "react";
import { motionDegraded } from "./Year2027Motion";

/**
 * 太歲環：全頁唯一的 3D 讚嘆時刻，放在結果揭曉處。
 * 十二生肖令牌立在傾斜的環面上，2027 未太歲是朱砂光柱，
 * 使用者的生肖令牌亮起金環，兩者之間拉一條關係線——
 * 沖是貫穿直線、值是同位共振、刑害破是弧線、平順是柔光。
 * 3D 承載的是真判讀關係，不是裝飾。WebGL 不可用時
 * 底層 SVG 環照常呈現同一份資訊。
 */

export const ZODIAC_RING = [
  { zhi: "子", animal: "鼠" },
  { zhi: "丑", animal: "牛" },
  { zhi: "寅", animal: "虎" },
  { zhi: "卯", animal: "兔" },
  { zhi: "辰", animal: "龍" },
  { zhi: "巳", animal: "蛇" },
  { zhi: "午", animal: "馬" },
  { zhi: "未", animal: "羊" },
  { zhi: "申", animal: "猴" },
  { zhi: "酉", animal: "雞" },
  { zhi: "戌", animal: "狗" },
  { zhi: "亥", animal: "豬" },
] as const;

export type TaiSuiRelation = "值" | "沖" | "刑" | "害" | "破" | "平順";

const TAI_SUI_INDEX = 7; // 未

function ringPoint(index: number, radius: number, cx: number, cy: number) {
  const a = ((index * 30 - 90) * Math.PI) / 180;
  return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) };
}

function SvgRing({ userIndex, relation }: { userIndex: number; relation: TaiSuiRelation }) {
  const tai = ringPoint(TAI_SUI_INDEX, 118, 160, 160);
  const user = ringPoint(userIndex, 118, 160, 160);
  return (
    <svg viewBox="0 0 320 320" role="img" aria-label={`十二生肖環：2027 未太歲與你的生肖關係為${relation}`} className="mx-auto w-full max-w-[320px]">
      <circle cx="160" cy="160" r="142" fill="none" stroke="var(--accent-gold-ornament)" strokeDasharray="2 8" opacity="0.7" />
      <circle cx="160" cy="160" r="118" fill="none" stroke="var(--border-subtle)" />
      <circle cx="160" cy="160" r="94" fill="none" stroke="var(--accent-brand)" opacity="0.3" />
      {relation === "沖" ? (
        <line x1={user.x} y1={user.y} x2={tai.x} y2={tai.y} stroke="var(--accent-cinnabar)" strokeWidth="2" strokeDasharray="5 5" />
      ) : relation !== "值" && relation !== "平順" ? (
        <path d={`M ${user.x} ${user.y} Q 160 160 ${tai.x} ${tai.y}`} fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeDasharray="5 5" />
      ) : null}
      <circle cx="160" cy="160" r="5" fill="var(--accent-cinnabar)" />
      <text x="160" y="146" textAnchor="middle" fontSize="12" letterSpacing="3" fill="var(--text-muted)">太歲</text>
      {ZODIAC_RING.map((item, i) => {
        const p = ringPoint(i, 118, 160, 160);
        const isTai = i === TAI_SUI_INDEX;
        const isUser = i === userIndex;
        return (
          <g key={item.zhi}>
            <circle
              cx={p.x}
              cy={p.y}
              r={isTai || isUser ? 21 : 16}
              fill={isTai ? "var(--accent-cinnabar)" : isUser ? "var(--accent-gold)" : "var(--bg-card)"}
              stroke={isUser && !isTai ? "var(--accent-gold-ornament)" : "var(--border-subtle)"}
              strokeWidth={isUser ? 2.5 : 1}
            />
            <text
              x={p.x}
              y={p.y + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={isTai || isUser ? 17 : 14}
              fontWeight="600"
              fill={isTai || isUser ? "var(--seal-paper)" : "var(--text-muted)"}
            >
              {item.animal}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Year2027TaiSuiRing({
  userZhi,
  relation,
}: {
  userZhi: string;
  relation: TaiSuiRelation;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);
  const userIndex = Math.max(0, ZODIAC_RING.findIndex((item) => item.zhi === userZhi));

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      try {
        // 效能降級：省流量／低階裝置不載 WebGL，SVG 環呈現同一份資訊
        const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
        if (nav.connection?.saveData || (nav.deviceMemory ?? 8) <= 2) return;
        const THREE = await import("three");
        if (disposed) return;
        const reduced = motionDegraded();
        const smallScreen = window.innerWidth < 640;
        const dark = document.documentElement.classList.contains("theme-ink");
        const celadon = dark ? 0x7fb5ab : 0x3a6d66;
        const gold = 0xa67e3e;
        const goldBright = 0xdfc79a;
        const cinnabar = 0xdc6046;
        const paper = dark ? 0xf7f2e8 : 0x2a2723;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !smallScreen, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, smallScreen ? 1.5 : 1.75));
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);
        setWebglReady(true);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 60);
        camera.position.set(0, 4.6, 10.2);
        camera.lookAt(0, 0.2, 0);

        const world = new THREE.Group();
        world.rotation.x = 0.32;
        scene.add(world);

        const RADIUS = 3.6;
        const tokenPos = (i: number, lift = 0) => {
          const a = ((i * 30 - 90) * Math.PI) / 180;
          return new THREE.Vector3(Math.cos(a) * RADIUS, lift, Math.sin(a) * RADIUS);
        };

        // 環面三圈
        for (const [radius, tube, color, opacity] of [
          [RADIUS + 0.55, 0.02, gold, 0.8],
          [RADIUS, 0.028, celadon, 0.75],
          [RADIUS - 0.55, 0.016, gold, 0.5],
        ] as const) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(radius, tube, 8, smallScreen ? 96 : 180),
            new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
          );
          ring.rotation.x = Math.PI / 2;
          world.add(ring);
        }

        const charSprite = (char: string, color: string, size: number) => {
          const canvas = document.createElement("canvas");
          canvas.width = 256;
          canvas.height = 256;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.fillStyle = color;
            ctx.font = "600 150px 'Noto Serif TC', serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(char, 128, 136);
          }
          const texture = new THREE.CanvasTexture(canvas);
          const sprite = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false })
          );
          sprite.scale.setScalar(size);
          return sprite;
        };

        const userIsTai = userIndex === TAI_SUI_INDEX;
        ZODIAC_RING.forEach((item, i) => {
          const isTai = i === TAI_SUI_INDEX;
          const isUser = i === userIndex;
          const lift = isTai || isUser ? 0.55 : 0;
          const disc = new THREE.Mesh(
            new THREE.CylinderGeometry(isTai || isUser ? 0.52 : 0.4, isTai || isUser ? 0.52 : 0.4, 0.12, smallScreen ? 24 : 40),
            new THREE.MeshStandardMaterial({
              color: isTai ? cinnabar : isUser ? goldBright : dark ? 0x2c2822 : 0xe2d7c0,
              roughness: 0.32,
              metalness: isUser ? 0.55 : 0.15,
              emissive: isTai ? cinnabar : isUser ? gold : 0x000000,
              emissiveIntensity: isTai ? 0.4 : isUser ? 0.35 : 0,
            })
          );
          disc.position.copy(tokenPos(i, lift));
          world.add(disc);
          const label = charSprite(
            item.animal,
            isTai || isUser ? "rgb(247,242,232)" : dark ? "rgb(185,178,164)" : "rgb(107,101,90)",
            isTai || isUser ? 0.95 : 0.72
          );
          label.position.copy(tokenPos(i, lift + 0.62));
          world.add(label);
          if (isUser && !userIsTai) {
            const halo = new THREE.Mesh(
              new THREE.TorusGeometry(0.68, 0.025, 10, 64),
              new THREE.MeshBasicMaterial({ color: goldBright, transparent: true, opacity: 0.95 })
            );
            halo.rotation.x = Math.PI / 2;
            halo.position.copy(tokenPos(i, lift));
            world.add(halo);
          }
        });

        // 未太歲光柱
        const pillar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.42, 3.4, 32, 1, true),
          new THREE.MeshBasicMaterial({
            color: cinnabar,
            transparent: true,
            opacity: 0.22,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        pillar.position.copy(tokenPos(TAI_SUI_INDEX, 2.1));
        world.add(pillar);

        // 樞點
        const pivot = new THREE.Mesh(
          new THREE.SphereGeometry(0.3, 28, 28),
          new THREE.MeshStandardMaterial({ color: cinnabar, emissive: cinnabar, emissiveIntensity: 0.45, roughness: 0.25 })
        );
        pivot.position.y = 0.35;
        world.add(pivot);

        // 關係線：沖貫穿、刑害破弧線、平順柔光弧、值同位不拉線
        let relationLine: InstanceType<typeof THREE.Mesh> | null = null;
        if (!userIsTai) {
          const from = tokenPos(userIndex, 0.75);
          const to = tokenPos(TAI_SUI_INDEX, 0.95);
          const mid = from.clone().add(to).multiplyScalar(0.5);
          mid.y = relation === "沖" ? 0.5 : 2.3;
          if (relation === "平順") mid.y = 1.5;
          const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
          relationLine = new THREE.Mesh(
            new THREE.TubeGeometry(curve, 64, relation === "沖" ? 0.045 : 0.035, 8),
            new THREE.MeshBasicMaterial({
              color: relation === "沖" ? cinnabar : relation === "平順" ? celadon : goldBright,
              transparent: true,
              opacity: relation === "平順" ? 0.55 : 0.95,
            })
          );
          world.add(relationLine);
          const bead = new THREE.Mesh(
            new THREE.SphereGeometry(0.13, 20, 20),
            new THREE.MeshBasicMaterial({ color: relation === "沖" ? cinnabar : goldBright })
          );
          bead.name = "relation-bead";
          world.add(bead);
          (world as unknown as { userData: Record<string, unknown> }).userData = { curve, bead };
        }

        // 星塵
        const starCount = smallScreen ? 110 : 260;
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i += 1) {
          starPos[i * 3] = (Math.sin(i * 127.1) * 0.5 + Math.cos(i * 311.7) * 0.5) * 16;
          starPos[i * 3 + 1] = Math.abs(Math.sin(i * 74.7)) * 6 - 1;
          starPos[i * 3 + 2] = -5 + Math.cos(i * 53.3) * 4;
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
        const stars = new THREE.Points(
          starGeo,
          new THREE.PointsMaterial({ color: gold, size: 0.05, transparent: true, opacity: 0.7 })
        );
        scene.add(stars);

        scene.add(new THREE.AmbientLight(0xffffff, 1.2));
        const sun = new THREE.PointLight(cinnabar, 50, 30);
        sun.position.copy(tokenPos(TAI_SUI_INDEX, 3));
        world.add(sun);
        const fill = new THREE.DirectionalLight(0xfff2dd, 1.7);
        fill.position.set(-6, 9, 7);
        scene.add(fill);
        void paper;

        let pointerX = 0;
        const onPointer = (event: PointerEvent) => {
          pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
        };
        const finePointer = window.matchMedia("(pointer: fine)").matches;
        if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });

        const onResize = () => {
          if (!mount.clientWidth || !mount.clientHeight) return;
          camera.aspect = mount.clientWidth / mount.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(mount.clientWidth, mount.clientHeight);
        };
        const observer = new ResizeObserver(onResize);
        observer.observe(mount);

        let visible = true;
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
        io.observe(mount);

        let frame = 0;
        let lastDraw = 0;
        const clock = new THREE.Clock();
        const render = (now = 0) => {
          frame = requestAnimationFrame(render);
          if (!visible || document.hidden) return;
          // 手機限 30fps：肉眼無差，省電省熱
          if (smallScreen && now - lastDraw < 33) return;
          lastDraw = now;
          const t = clock.getElapsedTime();
          if (!reduced) {
            world.rotation.y = Math.sin(t * 0.16) * 0.34 + pointerX * 0.22;
            pivot.scale.setScalar(1 + Math.sin(t * 2.1) * 0.13);
            pillar.material.opacity = 0.18 + Math.sin(t * 1.7) * 0.07;
            const data = (world as unknown as { userData: Record<string, unknown> }).userData;
            const curve = data.curve as InstanceType<typeof THREE.QuadraticBezierCurve3> | undefined;
            const bead = data.bead as InstanceType<typeof THREE.Mesh> | undefined;
            if (curve && bead) {
              bead.position.copy(curve.getPoint((t * 0.14) % 1));
            }
            if (relationLine) {
              (relationLine.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity =
                (relation === "平順" ? 0.5 : 0.85) + Math.sin(t * 2.4) * 0.12;
            }
          }
          camera.lookAt(0, 0.2, 0);
          renderer.render(scene, camera);
        };
        render();

        cleanup = () => {
          cancelAnimationFrame(frame);
          window.removeEventListener("pointermove", onPointer);
          observer.disconnect();
          io.disconnect();
          scene.traverse((obj) => {
            const mesh = obj as {
              geometry?: { dispose: () => void };
              material?: { dispose: () => void; map?: { dispose: () => void } };
            };
            mesh.geometry?.dispose();
            mesh.material?.map?.dispose();
            mesh.material?.dispose();
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        // WebGL 不可用：SVG 環已在底層呈現同一份資訊
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [userIndex, relation]);

  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div aria-hidden="true" className={`transition-opacity duration-700 ${webglReady ? "opacity-0" : "opacity-90"}`}>
        <SvgRing userIndex={userIndex} relation={relation} />
      </div>
      <div ref={mountRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />
    </div>
  );
}
