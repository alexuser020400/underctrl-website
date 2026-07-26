"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import {
  BarChart3,
  Bot,
  CalendarDays,
  Globe2,
  MapPin,
  Share2,
} from "lucide-react";

const connections = [
  { d: "M110 60 C180 120 220 200 300 300", delay: 0.4 },
  { d: "M490 50 C420 110 360 200 300 300", delay: 0.7 },
  { d: "M70 260 C150 270 220 285 300 300", delay: 1.0 },
  { d: "M530 240 C450 250 370 275 300 300", delay: 1.3 },
  { d: "M110 500 C170 440 230 370 300 300", delay: 1.6 },
  { d: "M500 490 C430 440 360 370 300 300", delay: 1.9 },
];

const orbitCards = [
  {
    labelKey: "website",
    icon: Globe2,
    className: "left-[6%] top-[8%]",
    delay: 0,
  },
  {
    labelKey: "aiAssistant",
    icon: Bot,
    className: "right-[4%] top-[6%]",
    delay: 0.5,
  },
  {
    labelKey: "booking",
    icon: CalendarDays,
    className: "left-[0%] top-[42%]",
    delay: 0.9,
  },
  {
    labelKey: "analytics",
    icon: BarChart3,
    className: "right-[0%] top-[38%]",
    delay: 0.3,
  },
  {
    labelKey: "social",
    icon: Share2,
    className: "left-[10%] bottom-[16%]",
    delay: 0.7,
  },
  {
    labelKey: "googleBusiness",
    icon: MapPin,
    className: "right-[8%] bottom-[18%]",
    delay: 1.1,
  },
] as const;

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

export function HeroEcosystem() {
  const t = useTranslations("home.ecosystem");
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopQuery,
    getIsDesktopSnapshot,
    getIsDesktopServerSnapshot,
  );

  const motionEnabled = !prefersReducedMotion;
  const particlesEnabled = motionEnabled && isDesktop;

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[520px] sm:max-w-[620px]"
      aria-label={t("ariaLabel")}
    >
      <div className="absolute inset-[7%] rounded-full border border-white/[0.07]" />
      <div className="absolute inset-[20%] rounded-full border border-dashed border-white/[0.09]" />

      <motion.div
        aria-hidden="true"
        className="hidden absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--cyan)]/10 blur-[70px] sm:block"
        animate={
          motionEnabled
            ? { scale: [0.9, 1.08, 0.9], opacity: [0.35, 0.65, 0.35] }
            : undefined
        }
        transition={
          motionEnabled
            ? { duration: 7, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="connection-gradient">
            <stop offset="0%" stopColor="#37DFFF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#C9FF3D" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#37DFFF" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {connections.map(({ d, delay }) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="url(#connection-gradient)"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.8, delay }}
          />
        ))}

        {particlesEnabled &&
          connections.map(({ d, delay }) => (
            <motion.circle
              key={`pulse-${d}`}
              r="3.5"
              fill="var(--lime)"
              style={{ offsetPath: `path("${d}")` }}
              initial={{ offsetDistance: "0%", opacity: 0 }}
              animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 1.8,
                delay: delay + 1.8,
                repeat: Infinity,
                repeatDelay: 3.4,
                ease: "easeInOut",
              }}
            />
          ))}
      </svg>

      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/15 bg-[#1c1f22]/95 shadow-[0_0_80px_rgba(55,223,255,0.12)] sm:backdrop-blur-xl sm:h-48 sm:w-48"
      >
        <motion.div
          animate={motionEnabled ? { rotate: [0, 4, -3, 0] } : undefined}
          transition={
            motionEnabled
              ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
              : undefined
          }
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.06] sm:h-14 sm:w-14"
        >
          <Image
            src="/logo-icon.png"
            alt=""
            width={386}
            height={254}
            className="h-6 w-auto sm:h-8"
          />
        </motion.div>

        <span className="mt-3 text-sm font-bold tracking-[-0.02em] sm:mt-4 sm:text-base">
          UNDER CTRL
        </span>
        <span className="mt-1 max-w-[92px] text-center text-[0.65rem] leading-tight text-[var(--foreground-muted)] sm:max-w-none sm:text-xs">
          {t("hubSubtitle")}
        </span>
      </motion.div>

      {orbitCards.map(({ labelKey, icon: Icon, className, delay }) => (
        <motion.div
          key={labelKey}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={
            motionEnabled
              ? { opacity: 1, scale: 1, y: [0, -8, 0] }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={
            motionEnabled
              ? {
                  opacity: { duration: 0.5, delay },
                  scale: { duration: 0.5, delay },
                  y: {
                    duration: 4.5 + delay,
                    delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }
              : { duration: 0.3, delay: 0 }
          }
          whileHover={{ scale: 1.08, y: -4 }}
          className={`absolute ${className} flex items-center gap-0 rounded-2xl border border-white/10 bg-white/[0.06] px-2.5 py-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] sm:backdrop-blur-xl sm:gap-2.5 sm:px-4 sm:py-3`}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[var(--cyan)] sm:h-9 sm:w-9">
            <Icon size={16} strokeWidth={1.8} className="sm:h-[18px] sm:w-[18px]" />
          </span>

          <span className="hidden whitespace-nowrap text-xs font-semibold text-[var(--foreground)] sm:inline sm:text-sm">
            {t(labelKey)}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
