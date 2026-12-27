"use client";

import React, { useEffect, useRef } from "react";

/**
 * 2027 入場 3D 舞台：年輪盤面、十二月柱、山河地形與朱砂日輪。
 * 純視覺儀式層，不承載判讀資料；WebGL 不可用或減少動態時
 * 退回靜態漸層，內容照常可讀。DPR 上限 1.75、離屏暫停。
 */
export function Year2027Stage() {
  const mountRef = useRef<HTMLDivElement>(null);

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
        const dark = document.documentElement.classList.contains("theme-ink");
        const celadon = dark ? 0x7fb5ab : 0x3a6d66;
        const gold = 0xa67e3e;
        const cinnabar = 0xdc6046;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(dark ? 0x11100e : 0xf7f2e8, 14, 30);
        const camera = new THREE.PerspectiveCamera(46, mount.clientWidth / Math.max(1, mount.clientHeight), 0.1, 60);
        camera.position.set(0, 3.4, 13.5);
        camera.lookAt(0, 0.4, 0);

        const world = new THREE.Group();
        scene.add(world);

        // 年輪盤面：三環傾斜如遊戲地圖底座
        const disc = new THREE.Group();
        disc.rotation.x = -Math.PI / 2.55;
        disc.position.set(3.6, 2.0, -2.2);
        disc.scale.setScalar(0.72);
        world.add(disc);
        for (const [radius, tube, color, opacity] of [
          [4.6, 0.035, gold, 0.9],
          [3.9, 0.02, gold, 0.65],
          [3.1, 0.025, celadon, 0.7],
          [2.2, 0.018, celadon, 0.45],
        ] as const) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(radius, tube, 10, 160),
            new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
          );
          disc.add(ring);
        }
        // 十二月柱：立體刻度柱，高度起伏如關卡地形
        const pillarHeights = [0.6, 0.95, 0.7, 1.25, 0.85, 1.45, 1.05, 0.65, 1.15, 0.8, 1.0, 1.35];
        pillarHeights.forEach((height, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const pillar = new THREE.Mesh(
            new THREE.BoxGeometry(0.1, height, 0.1),
            new THREE.MeshStandardMaterial({
              color: i % 4 === 0 ? cinnabar : celadon,
              roughness: 0.35,
              metalness: 0.25,
              transparent: true,
              opacity: 0.92,
            })
          );
          pillar.position.set(Math.cos(angle) * 4.25, Math.sin(angle) * 4.25, height / 2);
          pillar.rotation.x = Math.PI / 2;
          disc.add(pillar);
          const orb = new THREE.Mesh(
            new THREE.SphereGeometry(i % 4 === 0 ? 0.17 : 0.11, 20, 20),
            new THREE.MeshBasicMaterial({ color: i % 4 === 0 ? cinnabar : gold })
          );
          orb.position.set(Math.cos(angle) * 4.25, Math.sin(angle) * 4.25, height + 0.22);
          disc.add(orb);
        });
        const pivot = new THREE.Mesh(
          new THREE.SphereGeometry(0.34, 28, 28),
          new THREE.MeshStandardMaterial({ color: cinnabar, roughness: 0.25, emissive: cinnabar, emissiveIntensity: 0.35 })
        );
        pivot.position.z = 0.55;
        disc.add(pivot);

        // 山河地形：線框山稜 + 金色主河
        const terrainGeo = new THREE.PlaneGeometry(30, 9, 72, 22);
        const pos = terrainGeo.attributes.position;
        for (let i = 0; i < pos.count; i += 1) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          pos.setZ(i, Math.sin(x * 0.55) * Math.cos(y * 0.8) * 0.75 + Math.sin(x * 0.18 + y) * 0.5);
        }
        terrainGeo.computeVertexNormals();
        const terrain = new THREE.Mesh(
          terrainGeo,
          new THREE.MeshBasicMaterial({ color: celadon, wireframe: true, transparent: true, opacity: dark ? 0.22 : 0.3 })
        );
        terrain.rotation.x = -Math.PI / 2.35;
        terrain.position.set(0, -4.3, 1.5);
        world.add(terrain);

        const riverPoints: InstanceType<typeof THREE.Vector3>[] = [];
        for (let i = 0; i <= 60; i += 1) {
          const t = i / 60;
          riverPoints.push(new THREE.Vector3(-13 + t * 26, -2.55 + Math.sin(t * Math.PI * 3) * 0.35, 2.6 - t * 2.2));
        }
        const river = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(riverPoints), 90, 0.045, 8),
          new THREE.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.9 })
        );
        world.add(river);

        // 星塵
        const starCount = 420;
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i += 1) {
          starPos[i * 3] = (Math.sin(i * 127.1) * 0.5 + Math.cos(i * 311.7) * 0.5) * 22;
          starPos[i * 3 + 1] = Math.abs(Math.sin(i * 74.7)) * 9 - 2;
          starPos[i * 3 + 2] = -6 + Math.cos(i * 53.3) * 5;
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
        const stars = new THREE.Points(
          starGeo,
          new THREE.PointsMaterial({ color: gold, size: 0.055, transparent: true, opacity: 0.75 })
        );
        world.add(stars);

        scene.add(new THREE.AmbientLight(0xffffff, 1.15));
        const sun = new THREE.PointLight(cinnabar, 60, 30);
        sun.position.set(6, 5, 5);
        scene.add(sun);
        const fill = new THREE.DirectionalLight(0xfff2dd, 1.6);
        fill.position.set(-6, 8, 6);
        scene.add(fill);

        let pointerX = 0;
        let pointerY = 0;
        const onPointer = (event: PointerEvent) => {
          pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
          pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener("pointermove", onPointer, { passive: true });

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
        const clock = new THREE.Clock();
        const render = () => {
          frame = requestAnimationFrame(render);
          if (!visible) return;
          const t = clock.getElapsedTime();
          if (!reduced) {
            disc.rotation.z = t * 0.07;
            pivot.scale.setScalar(1 + Math.sin(t * 2.1) * 0.12);
            stars.rotation.y = t * 0.012;
            world.position.y = Math.sin(t * 0.55) * 0.14;
          }
          camera.position.x += (pointerX * 1.1 - camera.position.x) * 0.04;
          camera.position.y += (3.4 - pointerY * 0.7 - camera.position.y) * 0.04;
          camera.lookAt(0.4, 0.4, 0);
          renderer.render(scene, camera);
        };
        render();

        cleanup = () => {
          cancelAnimationFrame(frame);
          window.removeEventListener("pointermove", onPointer);
          observer.disconnect();
          io.disconnect();
          scene.traverse((obj) => {
            const mesh = obj as { geometry?: { dispose: () => void }; material?: { dispose: () => void } };
            mesh.geometry?.dispose();
            mesh.material?.dispose();
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        // WebGL 不可用：保留底層漸層，不擋內容
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={mountRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}
