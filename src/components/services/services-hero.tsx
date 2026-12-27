"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

export function ServicesHero() {
  const t = useTranslations("servicesPage");
  const cyclingWords = t.raw("cyclingWords") as string[];
  const prefersReducedMotion = useHydratedReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setIndex((current) => (current + 1) % cyclingWords.length);
    }, 2200);

    return () => clearInterval(interval);
  }, [prefersReducedMotion, cyclingWords.length]);

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-14rem] top-[8rem] -z-10 h-[32rem] w-[32rem] rounded-full bg-[var(--lime)]/[0.03] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10rem] top-[2rem] -z-10 h-[26rem] w-[26rem] rounded-full bg-[var(--cyan)]/[0.04] blur-[100px]"
      />

      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground-secondary)]"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--lime)] shadow-[0_0_15px_rgba(201,255,61,0.8)]" />
          {t("badge")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="display-font max-w-3xl text-[clamp(2.75rem,10vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
        >
          {t("headline")}
          <span className="mt-1 block h-[1.1em] text-[var(--lime)]">
            {prefersReducedMotion ? (
              cyclingWords[0]
            ) : (
              <AnimatePresence mode="wait">
                <motion.span
                  key={cyclingWords[index]}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {cyclingWords[index]}
                </motion.span>
              </AnimatePresence>
            )}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-lg sm:leading-8"
        >
          {t("paragraph")}
        </motion.p>
      </div>
    </section>
  );
}
