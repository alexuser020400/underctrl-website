"use client";

import { motion, useReducedMotion, type Transition } from "motion/react";
import { useTranslations } from "next-intl";

const EASE = [0.22, 1, 0.36, 1] as const;

type Principle = { title: string; body: string };

export function AboutContent() {
  const t = useTranslations("aboutPage");
  const principles = t.raw("principles.items") as Principle[];
  const prefersReducedMotion = useReducedMotion();

  const fadeUpInitial = prefersReducedMotion
    ? { opacity: 0, y: 0 }
    : { opacity: 0, y: 20 };
  const fadeUpInView = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0 };

  function fadeUpTransition(delay = 0, duration = 0.6): Transition {
    return {
      duration: prefersReducedMotion ? 0.3 : duration,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE,
    };
  }

  return (
    <section className="relative z-10 isolate overflow-hidden bg-[var(--background)] py-8 pb-24 sm:py-12 sm:pb-32">
      <div className="site-container flex flex-col gap-20 sm:gap-24">
        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpInView}
          viewport={{ once: true, amount: 0.4 }}
          transition={fadeUpTransition()}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--lime)]">
            {t("mission.label")}
          </p>
          <h2 className="display-font mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            {t("mission.heading")}
          </h2>
          <p className="mt-5 text-[0.95rem] leading-7 text-[var(--foreground-secondary)] sm:text-base sm:leading-8">
            {t("mission.body")}
          </p>
        </motion.div>

        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpInView}
          viewport={{ once: true, amount: 0.3 }}
          transition={fadeUpTransition()}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--cyan)]">
            {t("principles.label")}
          </p>
          <h2 className="display-font mt-3 max-w-2xl text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            {t("principles.heading")}
          </h2>

          <div className="mt-10 flex flex-col divide-y divide-white/[0.08] border-t border-white/[0.08]">
            {principles.map(({ title, body }, index) => (
              <div
                key={title}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className="display-font shrink-0 text-lg font-semibold text-[var(--foreground-muted)] sm:w-12">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1 max-w-xl text-[0.95rem] leading-7 text-[var(--foreground-secondary)]">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
