"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

export function AboutHero() {
  const t = useTranslations("aboutPage");
  const prefersReducedMotion = useReducedMotion();

  const fadeUpInitial = prefersReducedMotion
    ? { opacity: 0, y: 0 }
    : { opacity: 0, y: 24 };
  const fadeUpInView = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0 };

  return (
    <>
      {/* Pinned behind the page: AboutContent's opaque background scrolls up and covers it. */}
      <div className="fixed inset-0 h-screen w-full overflow-hidden">
        <Image
          src="/aboutus_photo.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)]/80 via-[var(--background)]/35 to-[var(--background)]/70" />
      </div>

      <section className="relative flex min-h-screen flex-col justify-center pb-16 pt-28 sm:pb-20 sm:pt-36">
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
            {t("headlinePlain")}
            <span className="text-[var(--lime)]"> {t("headlineAccent")}</span>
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
        </div>
      </section>
    </>
  );
}
