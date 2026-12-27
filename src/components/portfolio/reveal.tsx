"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Fades content up as it enters the viewport. With reduced motion the CSS
 * keeps it visible from the start, without waiting for scroll or JavaScript.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0.3 : 0.7,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`motion-reduce:!transform-none motion-reduce:!opacity-100 ${className}`}
    >
      {children}
    </motion.div>
  );
}
