"use client";

import { Link } from "@/i18n/navigation";
import { motion, useReducedMotion, type Transition } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  CalendarDays,
  Globe2,
  MapPin,
  Share2,
  Zap,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";

const EASE = [0.22, 1, 0.36, 1] as const;

const services = [
  { icon: Globe2, key: "websites" },
  { icon: CalendarDays, key: "booking" },
  { icon: Zap, key: "automations" },
  { icon: BarChart3, key: "analytics" },
  { icon: MapPin, key: "googleBusiness" },
  { icon: Share2, key: "social" },
  { icon: Bot, key: "ai" },
] as const;

export function ServiceDetailList() {
  const t = useTranslations("servicesPage");
  const prefersReducedMotion = useReducedMotion();

  const fadeUpInitial = prefersReducedMotion
    ? { opacity: 0 }
    : { opacity: 0, y: 24 };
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
    <section
      aria-label="Service details"
      className="relative isolate overflow-hidden py-8 sm:py-12"
    >
      <div className="site-container flex flex-col gap-20 sm:gap-28 lg:gap-32">
        {services.map(({ icon: Icon, key }, index) => {
          const reversed = index % 2 === 1;
          const accent = index % 2 === 0 ? "lime" : "cyan";

          return (
            <div
              key={key}
              className={`flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16 ${
                reversed ? "lg:flex-row-reverse" : ""
              }`}
            >
              <motion.div
                initial={fadeUpInitial}
                whileInView={fadeUpInView}
                viewport={{ once: true, amount: 0.4 }}
                transition={fadeUpTransition()}
                className="flex-1"
              >
                <span className="display-font block text-3xl font-semibold text-[var(--foreground-secondary)] sm:text-4xl">
                  0{index + 1}
                </span>

                <p
                  className={`mt-4 text-sm font-semibold uppercase tracking-[0.1em] ${
                    accent === "lime"
                      ? "text-[var(--lime)]"
                      : "text-[var(--cyan)]"
                  }`}
                >
                  {t("theProblem")}
                </p>
                <p className="mt-2 max-w-md text-[0.95rem] leading-7 text-[var(--foreground-secondary)]">
                  {t(`items.${key}.problem`)}
                </p>

                <h2 className="display-font mt-5 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                  {t(`items.${key}.title`)}
                </h2>

                <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-[var(--foreground-secondary)] sm:text-base sm:leading-8">
                  {t(`items.${key}.body`)}
                </p>

                <p className="mt-4 max-w-md text-sm italic leading-7 text-[var(--foreground-muted)]">
                  {t("forExample")} {t(`items.${key}.example`)}
                </p>

                <Link
                  href="/contact"
                  className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--lime)]"
                >
                  {t("askAboutThis")}
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </motion.div>

              <motion.div
                aria-hidden="true"
                initial={fadeUpInitial}
                whileInView={fadeUpInView}
                viewport={{ once: true, amount: 0.4 }}
                transition={fadeUpTransition(0.1, 0.7)}
                className="relative mx-auto flex h-[200px] w-full max-w-[320px] items-center justify-center rounded-3xl border border-white/10 bg-[#1e2226]/80 sm:h-[240px] sm:max-w-[380px] lg:mx-0 lg:h-[280px] lg:max-w-none lg:flex-1"
              >
                <motion.div
                  animate={
                    prefersReducedMotion ? undefined : { y: [0, -8, 0] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                  className={`flex h-20 w-20 items-center justify-center rounded-2xl sm:h-24 sm:w-24 ${
                    accent === "lime"
                      ? "bg-[var(--lime)]/12 text-[var(--lime)]"
                      : "bg-[var(--cyan)]/12 text-[var(--cyan)]"
                  }`}
                >
                  <Icon size={36} strokeWidth={1.6} />
                </motion.div>
              </motion.div>
            </div>
          );
        })}

        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpInView}
          viewport={{ once: true, amount: 0.4 }}
          transition={fadeUpTransition(0, 0.7)}
          className="rounded-3xl border border-white/10 bg-[var(--surface-elevated)] px-6 py-14 text-center shadow-[0_40px_100px_rgba(0,0,0,0.4)] sm:px-12 sm:py-16"
        >
          <h2 className="display-font text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            {t("cta.heading")}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-7 text-[var(--foreground-secondary)]">
            {t("cta.paragraph")}
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/contact">{t("cta.button")}</ButtonLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
