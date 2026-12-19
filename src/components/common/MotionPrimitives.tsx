"use client";

import React, { useEffect, useState } from "react";
import { LazyMotion, MotionConfig, m, useSpring, useTransform } from "framer-motion";

const loadMotionFeatures = () => import("framer-motion").then((mod) => mod.domMax);

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AppMotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.16, ease: LUXURY_EASE }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

/**
 * Stable, zero-jump fade wrapper for active page/tab panels (no vertical shift or scale blur).
 */
export function MotionTabStage({
  tabKey,
  children,
}: {
  tabKey: string;
  children: React.ReactNode;
}) {
  return (
    <m.div
      key={tabKey}
      className="min-h-[68dvh] [overflow-anchor:none]"
      initial={{ opacity: 0.92 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.14, ease: LUXURY_EASE }}
    >
      {children}
    </m.div>
  );
}

/**
 * Zero-flicker stable card wrapper (eliminates scroll-triggered whileInView jump/flash).
 */
export function MotionCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}

/**
 * Zero-flicker grid wrapper (renders immediately at full stability without scroll pop-in jumps).
 */
export function MotionStaggerGrid({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function MotionStaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

/**
 * Smooth numeric display initialized directly at target value (prevents 0 -> N flash on remount).
 */
export function AnimatedNumber({
  value,
  suffix = "",
  className = "",
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const spring = useSpring(value, { stiffness: 120, damping: 22, mass: 0.7 });
  const rounded = useTransform(spring, (v) => `${Math.round(v)}${suffix}`);
  const [display, setDisplay] = useState(`${value}${suffix}`);

  useEffect(() => {
    spring.set(value);
    const unsub = rounded.on("change", (latest) => setDisplay(latest));
    return () => unsub();
  }, [value, spring, rounded]);

  return <span className={`tabular-nums ${className}`}>{display}</span>;
}
