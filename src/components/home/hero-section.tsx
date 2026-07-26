"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { HeroEcosystem } from "@/components/home/hero-ecosystem";

export function HeroSection() {
  const t = useTranslations("home.hero");

  return (
    <section className="relative isolate min-h-screen overflow-hidden pt-24 sm:pt-32">
      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10"
      />

      <div
        aria-hidden="true"
        className="hidden pointer-events-none absolute left-[-15rem] top-[10rem] -z-10 h-[35rem] w-[35rem] rounded-full bg-[var(--lime)]/[0.025] blur-[100px] sm:block"
      />

      <div className="site-container grid min-h-[calc(100vh-6rem)] items-center gap-10 pb-12 sm:min-h-[calc(100vh-8rem)] sm:gap-12 sm:pb-16 lg:grid-cols-[0.88fr_1.12fr] lg:gap-6">
        <div className="relative z-10 max-w-2xl">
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
            transition={{
              duration: 0.8,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="display-font max-w-3xl text-[clamp(3.25rem,15vw,7.8rem)] font-semibold leading-[0.88] tracking-[-0.07em] sm:text-[clamp(4.5rem,9vw,7.8rem)] lg:text-[clamp(4.8rem,7.3vw,7.4rem)]"
          >
            {t("headlineLine1")}
            <span className="relative mt-2 block text-[var(--lime)]">
              {t("headlineLine2")}
              <span
                aria-hidden="true"
                className="absolute bottom-[0.06em] left-0 h-px w-[92%] bg-gradient-to-r from-[var(--lime)] via-[var(--cyan)] to-transparent opacity-70"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 max-w-xl text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:mt-8 sm:text-lg sm:leading-8"
          >
            {t("paragraph")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.34,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/contact">{t("startButton")}</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              {t("exploreButton")}
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground-muted)]"
          >
            <span>{t("tagWeb")}</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span>{t("tagAutomation")}</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span>{t("tagSocial")}</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span>{t("tagData")}</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative min-h-[390px] sm:min-h-[520px] lg:min-h-[650px]"
        >
          <HeroEcosystem />
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
    </section>
  );
}
