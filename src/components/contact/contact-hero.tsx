"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { ArrowDown } from "lucide-react";

export function ContactHero() {
  const t = useTranslations("contactPage");
  const prefersReducedMotion = useReducedMotion();

  const fadeUpInitial = prefersReducedMotion
    ? { opacity: 0, y: 0 }
    : { opacity: 0, y: 24 };
  const fadeUpInView = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0 };

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12rem] top-[6rem] -z-10 h-[28rem] w-[28rem] rounded-full bg-[var(--cyan)]/[0.04] blur-[100px]"
      />

      <div className="site-container">
        <motion.div
          initial={fadeUpInitial}
          animate={fadeUpInView}
          transition={{ duration: prefersReducedMotion ? 0.3 : 0.6 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground-secondary)]"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--lime)] shadow-[0_0_15px_rgba(201,255,61,0.8)]" />
          {t("badge")}
        </motion.div>

        <motion.h1
          initial={fadeUpInitial}
          animate={fadeUpInView}
          transition={{
            duration: prefersReducedMotion ? 0.3 : 0.8,
            delay: prefersReducedMotion ? 0 : 0.08,
          }}
          className="display-font max-w-2xl text-[clamp(2.5rem,8vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
        >
          {t("headline")}
        </motion.h1>

        <motion.p
          initial={fadeUpInitial}
          animate={fadeUpInView}
          transition={{
            duration: prefersReducedMotion ? 0.3 : 0.7,
            delay: prefersReducedMotion ? 0 : 0.16,
          }}
          className="mt-6 max-w-xl text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-lg sm:leading-8"
        >
          {t("paragraph")}
        </motion.p>

        <motion.div
          initial={fadeUpInitial}
          animate={fadeUpInView}
          transition={{
            duration: prefersReducedMotion ? 0.3 : 0.7,
            delay: prefersReducedMotion ? 0 : 0.24,
          }}
          className="mt-9"
        >
          <a
            href="#contact-form"
            className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[var(--lime)] px-8 py-3.5 text-base font-semibold transition duration-300 hover:scale-[1.03] hover:bg-[#d5ff68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)]"
            style={{ color: "#111315" }}
          >
            {t("jumpToFormButton")}
            <motion.span
              animate={
                prefersReducedMotion ? undefined : { y: [0, 4, 0] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
              }
              className="flex"
            >
              <ArrowDown
                aria-hidden="true"
                size={20}
                strokeWidth={2.2}
              />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
