"use client";

import { motion } from "motion/react";
import {
  BarChart3,
  Bot,
  CalendarDays,
  Globe2,
  Mail,
  MessageSquareText,
  Sparkles,
  Star,
} from "lucide-react";

const orbitCards = [
  {
    label: "Website",
    icon: Globe2,
    className: "left-[7%] top-[14%]",
    delay: 0,
  },
  {
    label: "AI assistant",
    icon: Bot,
    className: "right-[5%] top-[9%]",
    delay: 0.5,
  },
  {
    label: "Booking",
    icon: CalendarDays,
    className: "left-[1%] top-[48%]",
    delay: 0.9,
  },
  {
    label: "Analytics",
    icon: BarChart3,
    className: "right-[0%] top-[43%]",
    delay: 0.3,
  },
  {
    label: "Reviews",
    icon: Star,
    className: "left-[14%] bottom-[7%]",
    delay: 0.7,
  },
  {
    label: "Messages",
    icon: MessageSquareText,
    className: "right-[11%] bottom-[5%]",
    delay: 1.1,
  },
];

export function HeroEcosystem() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[520px] sm:max-w-[620px]"
      aria-label="Connected digital business ecosystem"
    >
      <div className="absolute inset-[7%] rounded-full border border-white/[0.07]" />
      <div className="absolute inset-[20%] rounded-full border border-dashed border-white/[0.09]" />

      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--cyan)]/10 blur-[70px]"
        animate={{
          scale: [0.9, 1.08, 0.9],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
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

        <motion.path
          d="M110 150 C190 210 205 270 300 300"
          fill="none"
          stroke="url(#connection-gradient)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.5 }}
        />

        <motion.path
          d="M490 130 C410 190 390 260 300 300"
          fill="none"
          stroke="url(#connection-gradient)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.8 }}
        />

        <motion.path
          d="M80 330 C175 330 205 310 300 300"
          fill="none"
          stroke="url(#connection-gradient)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 1.1 }}
        />

        <motion.path
          d="M520 315 C430 320 395 310 300 300"
          fill="none"
          stroke="url(#connection-gradient)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 1.4 }}
        />

        <motion.path
          d="M145 490 C210 420 230 360 300 300"
          fill="none"
          stroke="url(#connection-gradient)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 1.7 }}
        />

        <motion.path
          d="M465 485 C400 420 370 355 300 300"
          fill="none"
          stroke="url(#connection-gradient)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 2 }}
        />
      </svg>

      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/15 bg-[#171a1d]/95 shadow-[0_0_80px_rgba(55,223,255,0.12)] backdrop-blur-xl sm:h-48 sm:w-48"
      >
        <motion.div
          animate={{ rotate: [0, 5, -4, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--lime)] text-[#111315] shadow-[0_0_35px_rgba(201,255,61,0.25)] sm:h-16 sm:w-16"
        >
          <Sparkles className="h-6 w-6 sm:h-[30px] sm:w-[30px]" strokeWidth={1.8} />
        </motion.div>

        <span className="mt-4 text-sm font-semibold">Your business</span>
        <span className="mt-1 text-xs text-[var(--foreground-muted)]">
          One connected system
        </span>
      </motion.div>

      {orbitCards.map(({ label, icon: Icon, className, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -8, 0],
          }}
          transition={{
            opacity: { duration: 0.5, delay },
            scale: { duration: 0.5, delay },
            y: {
              duration: 4.5 + delay,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          whileHover={{
            scale: 1.06,
            y: -5,
          }}
          className={`absolute ${className} flex min-w-28 items-center gap-2.5 rounded-2xl border border-white/10 bg-[#191c1f]/90 px-3.5 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:min-w-36 sm:px-4`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[var(--cyan)]">
            <Icon size={18} strokeWidth={1.8} />
          </span>

          <span className="text-xs font-semibold text-[var(--foreground)] sm:text-sm">
            {label}
          </span>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, x: 20, y: 10 }}
        animate={{
          opacity: 1,
          x: 0,
          y: [0, -7, 0],
        }}
        transition={{
          opacity: { delay: 1.5, duration: 0.5 },
          x: { delay: 1.5, duration: 0.5 },
          y: {
            delay: 1.5,
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="absolute right-[2%] top-[28%] hidden items-center gap-3 rounded-2xl border border-[var(--lime)]/25 bg-[#1d211c]/95 px-4 py-3 shadow-[0_20px_55px_rgba(0,0,0,0.26)] sm:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--lime)] text-[#111315]">
          <Mail size={15} />
        </span>

        <div>
          <p className="text-[0.65rem] uppercase tracking-[0.13em] text-[var(--foreground-muted)]">
            Automation
          </p>
          <p className="mt-0.5 text-xs font-semibold">Lead confirmed</p>
        </div>
      </motion.div>
    </div>
  );
}