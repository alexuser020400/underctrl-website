"use client";

import { motion, type Transition } from "motion/react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

/**
 * Shared glass-panel chrome every service visual renders inside, so all
 * seven scenes read as one design system rather than six unrelated ones.
 */
export function VisualChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1c2024] to-[#121417] shadow-[0_30px_70px_rgba(0,0,0,0.35)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-8 h-28 w-28 rounded-full bg-[#4d6bff]/[0.09] blur-[45px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-6 h-32 w-32 rounded-full bg-[#8b5cf6]/[0.09] blur-[50px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.05] via-transparent to-transparent"
      />
      <div className="relative flex h-full w-full flex-col p-[7%]">
        {children}
      </div>
    </div>
  );
}

export function MiniCard({
  className = "",
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={style}
      className={`rounded-xl border border-white/[0.08] bg-white/[0.035] ${className}`}
    >
      {children}
    </div>
  );
}

export function StatusDot({ color = "var(--lime)" }: { color?: string }) {
  const prefersReducedMotion = useHydratedReducedMotion();
  const pulseTransition: Transition = {
    duration: 2.2,
    repeat: Infinity,
    ease: "easeInOut",
  };

  return (
    <span className="relative flex h-1.5 w-1.5 shrink-0">
      {!prefersReducedMotion && (
        <motion.span
          className="absolute inline-flex h-full w-full rounded-full"
          style={{ backgroundColor: color }}
          animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
          transition={pulseTransition}
        />
      )}
      <span
        className="relative inline-flex h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
    </span>
  );
}

export function useSceneMotion() {
  const prefersReducedMotion = useHydratedReducedMotion();
  return { prefersReducedMotion, animate: !prefersReducedMotion };
}
