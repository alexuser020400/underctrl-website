"use client";

import { motion } from "motion/react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { MiniCard, useSceneMotion } from "@/components/services/visuals/visual-chrome";

const CELLS = Array.from({ length: 21 });
const SELECTED_INDEX = 16;
const TIME_SLOTS = ["09:00", "11:30", "14:00"];

export function BookingVisual({ color }: { color: string }) {
  const { animate } = useSceneMotion();

  return (
    <div className="flex h-full w-full flex-col gap-[5%]">
      <div className="flex shrink-0 items-center justify-between">
        <span className="h-1.5 w-14 rounded-full bg-white/14" />
        <div className="flex items-center gap-1.5 text-[var(--foreground-muted)]">
          <ChevronLeft size={11} strokeWidth={2} />
          <ChevronRight size={11} strokeWidth={2} />
        </div>
      </div>

      <MiniCard className="grid flex-1 grid-cols-7 content-center gap-[6%] p-[6%]">
        {CELLS.map((_, i) => {
          const isSelected = i === SELECTED_INDEX;
          return (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.3, delay: 0.015 * i }}
              className="aspect-square rounded-md"
              style={{
                backgroundColor: isSelected ? color : "rgba(255,255,255,0.06)",
              }}
            />
          );
        })}
      </MiniCard>

      <div className="flex shrink-0 gap-[4%]">
        {TIME_SLOTS.map((slot, i) => (
          <MiniCard
            key={slot}
            className={`flex-1 px-[6%] py-[5%] text-center text-[7px] font-semibold sm:text-[8px] ${
              i === 1
                ? "text-[#111315]"
                : "text-[var(--foreground-secondary)]"
            }`}
            style={i === 1 ? { backgroundColor: color, borderColor: color } : undefined}
          >
            {slot}
          </MiniCard>
        ))}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-[4%]">
        <MiniCard className="flex flex-1 flex-col gap-1 px-[8%] py-[6%]">
          <span className="h-1.5 w-[70%] rounded-full bg-white/12" />
          <span className="h-1.5 w-[45%] rounded-full bg-white/12" />
        </MiniCard>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.5, ease: "backOut" }}
          className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border sm:h-10 sm:w-10"
          style={{ borderColor: color }}
        >
          <Check size={14} strokeWidth={2.5} style={{ color }} />
          {animate && (
            <motion.span
              className="absolute inset-0 rounded-full"
              style={{ border: `1px solid ${color}` }}
              animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}
