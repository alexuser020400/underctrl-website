"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";
import { useTranslations } from "next-intl";
import {
  BarChart3,
  CalendarDays,
  CalendarX,
  Copy,
  FileSpreadsheet,
  LayoutDashboard,
  Mail,
  MessageCircle,
  MessageSquareText,
  MessagesSquare,
  NotebookPen,
  PhoneCall,
  RefreshCw,
  Workflow,
} from "lucide-react";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const row1Chips = [
  {
    icon: MessageCircle,
    labelKey: "instagram",
    className: "left-[0%] top-[2%] rotate-[-4deg]",
  },
  {
    icon: MessageSquareText,
    labelKey: "whatsapp",
    className: "right-[0%] top-[24%] rotate-[3deg]",
  },
  {
    icon: MessagesSquare,
    labelKey: "messenger",
    className: "left-[4%] bottom-[22%] rotate-[4deg]",
  },
  {
    icon: Mail,
    labelKey: "email",
    className: "right-[2%] bottom-[0%] rotate-[-3deg]",
  },
] as const;

const row2Chips = [
  {
    icon: PhoneCall,
    labelKey: "phoneCalls",
    className: "left-[0%] top-[2%] rotate-[-4deg]",
  },
  {
    icon: NotebookPen,
    labelKey: "notebook",
    className: "right-[0%] top-[34%] rotate-[3deg]",
  },
  {
    icon: FileSpreadsheet,
    labelKey: "spreadsheet",
    className: "left-[4%] bottom-[4%] rotate-[-3deg]",
  },
] as const;

const closingSatellites = [
  { icon: Mail, className: "left-[8%] top-[10%]" },
  { icon: CalendarDays, className: "left-[42%] top-[2%]" },
  { icon: BarChart3, className: "right-[6%] top-[10%]" },
];

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeToDesktopQuery(callback: () => void) {
  const mediaQueryList = window.matchMedia(DESKTOP_QUERY);
  mediaQueryList.addEventListener("change", callback);
  return () => mediaQueryList.removeEventListener("change", callback);
}

function getIsDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getIsDesktopServerSnapshot() {
  return false;
}

export function BusinessProblemsSection() {
  const t = useTranslations("home.problems");
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopQuery,
    getIsDesktopSnapshot,
    getIsDesktopServerSnapshot,
  );

  const motionEnabled = !useHydratedReducedMotion();

  const fadeUpInitial = prefersReducedMotion
    ? { opacity: 0, y: 0 }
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

  function chipMotion(index: number) {
    const initial = prefersReducedMotion
      ? { opacity: 0, scale: 1, y: 0 }
      : { opacity: 0, scale: 0.85, y: 14 };

    const amplitude = isDesktop ? 9 : 6;

    const inView = motionEnabled
      ? { opacity: 1, scale: 1, y: [0, -amplitude, 0] }
      : { opacity: 1, scale: 1 };

    const transition: Transition = motionEnabled
      ? {
          opacity: { duration: 0.5, delay: index * 0.1 },
          scale: { duration: 0.5, delay: index * 0.1 },
          y: {
            duration: (isDesktop ? 4.2 : 5) + index * 0.4,
            delay: index * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }
      : {
          duration: 0.3,
          delay: 0,
        };

    return { initial, whileInView: inView, transition };
  }

  return (
    <section
      id="business-problems"
      aria-labelledby="business-problems-heading"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="hidden pointer-events-none absolute right-[-12rem] top-[6rem] -z-10 h-[32rem] w-[32rem] rounded-full bg-[var(--cyan)]/[0.03] blur-[100px] sm:block"
      />

      <div className="site-container">
        <div className="max-w-3xl">
          <motion.h2
            id="business-problems-heading"
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.3 }}
            transition={fadeUpTransition()}
            className="display-font max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl"
          >
            {t("headline")}
          </motion.h2>

          <motion.p
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.3 }}
            transition={fadeUpTransition(0.08)}
            className="mt-6 max-w-xl text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-lg sm:leading-8"
          >
            {t("paragraph")}
          </motion.p>
        </div>

        <div className="mt-20 flex flex-col gap-20 sm:mt-24 sm:gap-28 lg:gap-32">
          {/* Row 01 — messages scattered across channels */}
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
            <motion.div
              initial={fadeUpInitial}
              whileInView={fadeUpInView}
              viewport={{ once: true, amount: 0.4 }}
              transition={fadeUpTransition()}
              className="flex-1"
            >
              <span className="display-font block text-3xl font-semibold text-[var(--foreground-secondary)] sm:text-4xl">
                01
              </span>
              <h3 className="display-font mt-4 text-2xl font-semibold tracking-[-0.03em] sm:mt-5 sm:text-3xl">
                {t("row1.heading")}
              </h3>
              <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-[var(--foreground-secondary)] sm:text-base sm:leading-8">
                {t("row1.body")}
              </p>
            </motion.div>

            <motion.div
              aria-hidden="true"
              initial={fadeUpInitial}
              whileInView={fadeUpInView}
              viewport={{ once: true, amount: 0.4 }}
              transition={fadeUpTransition(0.1, 0.7)}
              className="relative mx-auto h-[210px] w-full max-w-[320px] sm:h-[240px] sm:max-w-[380px] lg:mx-0 lg:h-[280px] lg:max-w-none lg:flex-1"
            >
              {row1Chips.map(({ icon: Icon, labelKey, className }, index) => {
                const motionProps = chipMotion(index);

                return (
                  <motion.div
                    key={labelKey}
                    initial={motionProps.initial}
                    whileInView={motionProps.whileInView}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={motionProps.transition}
                    className={`absolute flex min-w-[108px] items-center gap-2 rounded-2xl border border-white/10 bg-[#1e2226]/90 px-2.5 py-2 shadow-[0_18px_50px_rgba(0,0,0,0.22)] sm:backdrop-blur-xl sm:min-w-[150px] sm:gap-3 sm:px-4 sm:py-3.5 lg:min-w-[168px] ${className}`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[var(--cyan)] sm:h-10 sm:w-10">
                      <Icon size={16} strokeWidth={1.8} className="sm:h-[18px] sm:w-[18px]" />
                    </span>
                    <span className="text-xs font-semibold text-[var(--foreground)] sm:text-sm">
                      {t(`row1.${labelKey}`)}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Row 02 — bookings through calls, notebooks and spreadsheets */}
          <div className="flex flex-col gap-10 lg:flex-row lg:flex-row-reverse lg:items-center lg:gap-16">
            <motion.div
              initial={fadeUpInitial}
              whileInView={fadeUpInView}
              viewport={{ once: true, amount: 0.4 }}
              transition={fadeUpTransition()}
              className="flex-1"
            >
              <span className="display-font block text-3xl font-semibold text-[var(--foreground-secondary)] sm:text-4xl">
                02
              </span>
              <h3 className="display-font mt-4 text-2xl font-semibold tracking-[-0.03em] sm:mt-5 sm:text-3xl">
                {t("row2.heading")}
              </h3>
              <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-[var(--foreground-secondary)] sm:text-base sm:leading-8">
                {t("row2.body")}
              </p>
            </motion.div>

            <motion.div
              aria-hidden="true"
              initial={fadeUpInitial}
              whileInView={fadeUpInView}
              viewport={{ once: true, amount: 0.4 }}
              transition={fadeUpTransition(0.1, 0.7)}
              className="relative mx-auto h-[210px] w-full max-w-[320px] sm:h-[240px] sm:max-w-[380px] lg:mx-0 lg:h-[280px] lg:max-w-none lg:flex-1"
            >
              {row2Chips.map(({ icon: Icon, labelKey, className }, index) => {
                const motionProps = chipMotion(index);

                return (
                  <motion.div
                    key={labelKey}
                    initial={motionProps.initial}
                    whileInView={motionProps.whileInView}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={motionProps.transition}
                    className={`absolute flex min-w-[108px] items-center gap-2 rounded-2xl border border-white/10 bg-[#1e2226]/90 px-2.5 py-2 shadow-[0_18px_50px_rgba(0,0,0,0.22)] sm:backdrop-blur-xl sm:min-w-[150px] sm:gap-3 sm:px-4 sm:py-3.5 lg:min-w-[168px] ${className}`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[var(--cyan)] sm:h-10 sm:w-10">
                      <Icon size={16} strokeWidth={1.8} className="sm:h-[18px] sm:w-[18px]" />
                    </span>
                    <span className="text-xs font-semibold text-[var(--foreground)] sm:text-sm">
                      {t(`row2.${labelKey}`)}
                    </span>
                  </motion.div>
                );
              })}

              <motion.div
                initial={prefersReducedMotion ? { opacity: 0, x: 0 } : { opacity: 0, x: 16 }}
                whileInView={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: [0.6, 1, 0.6], x: 0 }
                }
                viewport={{ once: false, amount: 0.4 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.3 }
                    : {
                        x: { duration: 0.5, delay: 0.4 },
                        opacity: {
                          duration: 2.4,
                          delay: 0.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }
                }
                className="absolute right-[2%] top-[4%] flex min-w-[140px] items-center gap-3 rounded-2xl border border-white/15 bg-[#1d211c]/95 px-3.5 py-3 shadow-[0_20px_55px_rgba(0,0,0,0.26)] sm:min-w-[160px]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--lime)]/15 text-[var(--lime)] sm:h-10 sm:w-10">
                  <CalendarX size={18} strokeWidth={1.8} />
                </span>
                <span className="text-sm font-semibold text-[var(--foreground)]">
                  {t("row2.missedBooking")}
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Row 03 — manual copying instead of growing the business */}
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
            <motion.div
              initial={fadeUpInitial}
              whileInView={fadeUpInView}
              viewport={{ once: true, amount: 0.4 }}
              transition={fadeUpTransition()}
              className="flex-1"
            >
              <span className="display-font block text-3xl font-semibold text-[var(--foreground-secondary)] sm:text-4xl">
                03
              </span>
              <h3 className="display-font mt-4 text-2xl font-semibold tracking-[-0.03em] sm:mt-5 sm:text-3xl">
                {t("row3.heading")}
              </h3>
              <p className="mt-4 max-w-md text-[0.95rem] leading-7 text-[var(--foreground-secondary)] sm:text-base sm:leading-8">
                {t("row3.body")}
              </p>
            </motion.div>

            <motion.div
              aria-hidden="true"
              initial={fadeUpInitial}
              whileInView={fadeUpInView}
              viewport={{ once: true, amount: 0.4 }}
              transition={fadeUpTransition(0.1, 0.7)}
              className="relative mx-auto flex h-[210px] w-full max-w-[320px] items-center justify-between sm:h-[240px] sm:max-w-[380px] lg:mx-0 lg:h-[280px] lg:max-w-none lg:flex-1"
            >
              <div className="flex min-w-[128px] items-center gap-3 rounded-2xl border border-white/10 bg-[#1e2226]/90 px-3.5 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.22)] sm:backdrop-blur-xl sm:min-w-[150px] sm:px-4 sm:py-3.5 lg:min-w-[168px]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[var(--cyan)] sm:h-10 sm:w-10">
                  <FileSpreadsheet size={18} strokeWidth={1.8} />
                </span>
                <span className="text-sm font-semibold text-[var(--foreground)]">
                  {t("row3.oldRecords")}
                </span>
              </div>

              <motion.div
                whileInView={
                  prefersReducedMotion
                    ? undefined
                    : { rotate: 360 }
                }
                viewport={{ once: false, amount: 0.4 }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: isDesktop ? 7 : 11,
                        repeat: Infinity,
                        ease: "linear",
                      }
                }
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#1c1f22]/95 text-[var(--foreground-secondary)] sm:h-16 sm:w-16"
              >
                <RefreshCw size={24} strokeWidth={1.8} />
              </motion.div>

              <div className="flex min-w-[128px] items-center gap-3 rounded-2xl border border-white/10 bg-[#1e2226]/90 px-3.5 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.22)] sm:backdrop-blur-xl sm:min-w-[150px] sm:px-4 sm:py-3.5 lg:min-w-[168px]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[var(--cyan)] sm:h-10 sm:w-10">
                  <LayoutDashboard size={18} strokeWidth={1.8} />
                </span>
                <span className="text-sm font-semibold text-[var(--foreground)]">
                  {t("row3.yourSystems")}
                </span>
              </div>

              {motionEnabled && (
                <motion.div
                  whileInView={{
                    x: isDesktop ? [-70, 70, -70] : [-42, 42, -42],
                    opacity: [0, 1, 0],
                  }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{
                    duration: isDesktop ? 5 : 6.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute left-1/2 top-[38%] flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-lg bg-white/[0.06] text-[var(--foreground-muted)]"
                >
                  <Copy size={16} strokeWidth={1.8} />
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Closing panel — bridge toward the connected ecosystem */}
        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpInView}
          viewport={{ once: true, amount: 0.4 }}
          transition={fadeUpTransition(0, 0.7)}
          className="relative mt-24 overflow-hidden rounded-3xl border border-white/15 bg-[var(--surface-elevated)] px-6 py-14 text-center shadow-[0_40px_100px_rgba(0,0,0,0.4)] sm:mt-28 sm:px-12 sm:py-20"
        >
          <div
            aria-hidden="true"
            className="grid-background pointer-events-none absolute inset-0 -z-10"
          />

          <motion.div
            aria-hidden="true"
            whileInView={
              motionEnabled
                ? { scale: [0.9, 1.06, 0.9], opacity: [0.35, 0.6, 0.35] }
                : undefined
            }
            viewport={{ once: false, amount: 0.4 }}
            transition={
              motionEnabled
                ? { duration: 7, repeat: Infinity, ease: "easeInOut" }
                : undefined
            }
            className="hidden pointer-events-none absolute left-1/2 top-[40%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--lime)]/10 blur-[60px] sm:block"
          />

          <div
            aria-hidden="true"
            className="relative mx-auto h-[170px] w-full max-w-[320px] sm:h-[200px] sm:max-w-[360px]"
          >
            <svg
              viewBox="0 0 320 170"
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="problems-connection-gradient">
                  <stop offset="0%" stopColor="#37DFFF" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#C9FF3D" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#37DFFF" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              <motion.path
                d="M40 30 C90 55 120 80 160 110"
                fill="none"
                stroke="url(#problems-connection-gradient)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={fadeUpTransition(0.2, 1)}
              />
              <motion.path
                d="M160 12 C160 45 160 78 160 110"
                fill="none"
                stroke="url(#problems-connection-gradient)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={fadeUpTransition(0.4, 1)}
              />
              <motion.path
                d="M280 30 C230 55 200 80 160 110"
                fill="none"
                stroke="url(#problems-connection-gradient)"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={fadeUpTransition(0.6, 1)}
              />
            </svg>

            {closingSatellites.map(({ icon: Icon, className }, index) => (
              <motion.div
                key={className}
                initial={fadeUpInitial}
                whileInView={fadeUpInView}
                viewport={{ once: true, amount: 0.5 }}
                transition={fadeUpTransition(0.3 + index * 0.15, 0.5)}
                className={`absolute flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#1e2226]/90 text-[var(--cyan)] shadow-[0_12px_30px_rgba(0,0,0,0.22)] ${className}`}
              >
                <Icon size={20} strokeWidth={1.8} />
              </motion.div>
            ))}

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0, scale: 1 }
                  : { opacity: 0, scale: 0.75 }
              }
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={fadeUpTransition(0.5, 0.6)}
              className="absolute left-1/2 top-[62%] flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#1c1f22]/95 shadow-[0_0_60px_rgba(201,255,61,0.15)] sm:h-24 sm:w-24"
            >
              <motion.div
                whileInView={
                  motionEnabled ? { rotate: [0, 5, -4, 0] } : undefined
                }
                viewport={{ once: false, amount: 0.4 }}
                transition={
                  motionEnabled
                    ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
                    : undefined
                }
              >
                <Workflow
                  className="h-7 w-7 text-[var(--lime)] sm:h-8 sm:w-8"
                  strokeWidth={1.8}
                />
              </motion.div>
            </motion.div>
          </div>

          <motion.h3
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.5 }}
            transition={fadeUpTransition(0.65)}
            className="display-font mt-8 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl"
          >
            {t("closing.headingPlain")}
            <span className="text-[var(--lime)]">
              {t("closing.headingAccent")}
            </span>
            {t("closing.headingSuffix")}
          </motion.h3>

          <motion.p
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.5 }}
            transition={fadeUpTransition(0.72)}
            className="mx-auto mt-4 max-w-md text-[0.95rem] leading-7 text-[var(--foreground-secondary)] sm:text-base"
          >
            {t("closing.paragraph")}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
