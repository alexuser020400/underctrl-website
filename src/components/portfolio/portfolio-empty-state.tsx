"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

export function PortfolioEmptyState() {
  const t = useTranslations("portfolioPage");
  const prefersReducedMotion = useReducedMotion();

  const fadeUpInitial = prefersReducedMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 24 };
  const fadeUpInView = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0 };

  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden pt-24 sm:pt-32">
      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10"
      />

      <div className="site-container">
        <motion.div
          initial={fadeUpInitial}
          animate={fadeUpInView}
          transition={{ duration: prefersReducedMotion ? 0.3 : 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground-secondary)]"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--lime)] shadow-[0_0_15px_rgba(201,255,61,0.8)]" />
          {t("badge")}
        </motion.div>
      </div>
    </section>
  );
}
