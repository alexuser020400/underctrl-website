"use client";

import { motion } from "motion/react";
import { MessageSquare, CalendarDays, Zap, Clock, Check } from "lucide-react";
import { useSceneMotion } from "@/components/services/visuals/visual-chrome";

const SOURCES = [
  { key: "message", icon: MessageSquare, x: 8, y: 22 },
  { key: "booking", icon: CalendarDays, x: 8, y: 74 },
];
const HUB = { x: 48, y: 48 };
const OUTPUT = { x: 90, y: 48 };

export function AutomationVisual({ color }: { color: string }) {
  const { animate } = useSceneMotion();

  return (
    <div className="relative h-full w-full">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        {SOURCES.map((n) => (
          <motion.line
            key={n.key}
            x1={n.x}
            y1={n.y}
            x2={HUB.x}
            y2={HUB.y}
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="0.6"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          />
        ))}
        <motion.line
          x1={HUB.x}
          y1={HUB.y}
          x2={OUTPUT.x}
          y2={OUTPUT.y}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="0.6"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        />

        {animate &&
          SOURCES.map((n, i) => (
            <motion.circle
              key={`pulse-${n.key}`}
              r="1.4"
              fill={color}
              style={{
                offsetPath: `path("M${n.x} ${n.y} L${HUB.x} ${HUB.y}")`,
              }}
              initial={{ offsetDistance: "0%", opacity: 0 }}
              animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 1.3,
                delay: 0.6 + i * 0.7,
                repeat: Infinity,
                repeatDelay: 2.2,
                ease: "easeInOut",
              }}
            />
          ))}

        {animate && (
          <motion.circle
            r="1.6"
            fill={color}
            style={{
              offsetPath: `path("M${HUB.x} ${HUB.y} L${OUTPUT.x} ${OUTPUT.y}")`,
            }}
            initial={{ offsetDistance: "0%", opacity: 0 }}
            animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 0.9,
              delay: 1.7,
              repeat: Infinity,
              repeatDelay: 2.9,
              ease: "easeInOut",
            }}
          />
        )}
      </svg>

      {SOURCES.map((n) => {
        const Icon = n.icon;
        return (
          <div
            key={n.key}
            className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border border-white/10 bg-[#15181b] sm:h-9 sm:w-9"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <Icon size={13} strokeWidth={1.8} className="text-[var(--foreground-secondary)]" />
          </div>
        );
      })}

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4, delay: 0.2, ease: "backOut" }}
        className="absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border sm:h-14 sm:w-14"
        style={{ left: `${HUB.x}%`, top: `${HUB.y}%`, borderColor: color }}
      >
        <motion.span
          animate={animate ? { rotate: [0, 12, -8, 0] } : undefined}
          transition={
            animate
              ? { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
              : undefined
          }
        >
          <Zap size={16} strokeWidth={2} fill={color} style={{ color }} />
        </motion.span>
        {animate && (
          <motion.span
            className="absolute inset-0 rounded-full"
            style={{ border: `1px solid ${color}` }}
            animate={{ scale: [1, 1.35], opacity: [0.5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
          />
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4, delay: 0.55 }}
        className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border border-white/10 bg-[#15181b] sm:h-10 sm:w-10"
        style={{ left: `${OUTPUT.x}%`, top: `${OUTPUT.y}%` }}
      >
        <motion.span
          initial={{ opacity: 1 }}
          whileInView={{ opacity: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.3, delay: 1.9 }}
          className="absolute"
        >
          <Clock size={13} strokeWidth={2} className="text-[var(--foreground-muted)]" />
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.3, delay: 1.9 }}
          className="absolute"
        >
          <Check size={13} strokeWidth={2.5} style={{ color }} />
        </motion.span>
      </motion.div>
    </div>
  );
}
