"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface TactileFolioCardProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum subtle museum-grade perspective tilt in degrees (default 3.2) */
  maxTilt?: number;
}

/**
 * Song-Edition Tactile Xuan-Paper Folio Wrapper
 * - Restrained pointer-reactive tilt (±3.2deg) & soft raking mineral-glaze light sheen
 * - Automatically disables tilt on touch/coarse pointers and respects prefers-reduced-motion
 */
export function TactileFolioCard({
  children,
  className = "",
  maxTilt = 3.2,
}: TactileFolioCardProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 26, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 26, mass: 0.6 });
  const glareX = useSpring(rawGlareX, { stiffness: 220, damping: 28 });
  const glareY = useSpring(rawGlareY, { stiffness: 220, damping: 28 });

  const sheenBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, color-mix(in srgb, var(--accent-gold) 13%, transparent) 0%, color-mix(in srgb, var(--accent-brand) 6%, transparent) 42%, transparent 75%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    rawRotateY.set((px - 0.5) * maxTilt * 2);
    rawRotateX.set((0.5 - py) * maxTilt * 2);
    rawGlareX.set(px * 100);
    rawGlareY.set(py * 100);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlareX.set(50);
    rawGlareY.set(50);
  };

  return (
    <div style={{ perspective: 1000 }} className="w-full">
      <motion.div
        ref={ref}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={`relative will-change-transform ${className}`}
      >
        {children}

        {/* Subtle Raking Mineral-Glaze Sheen on Desktop Pointer Hover */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
            style={{
              background: sheenBackground,
              opacity: hovered ? 1 : 0,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
