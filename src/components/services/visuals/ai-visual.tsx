"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { MiniCard, StatusDot, useSceneMotion } from "@/components/services/visuals/visual-chrome";

const ROWS = [
  { tagKey: "aiTagUrgent", initial: "U", subjectWidth: "w-[80%]", previewWidth: "w-[55%]" },
  { tagKey: "aiTagGeneral", initial: "G", subjectWidth: "w-[60%]", previewWidth: "w-[70%]" },
  { tagKey: "aiTagBilling", initial: "B", subjectWidth: "w-[70%]", previewWidth: "w-[40%]" },
] as const;

export function AiVisual({ color }: { color: string }) {
  const { animate } = useSceneMotion();
  const t = useTranslations("servicesPage.visuals");

  return (
    <div className="flex h-full w-full flex-col justify-center gap-[6%]">
      <div className="flex items-center gap-2">
        <motion.span
          animate={animate ? { rotate: [0, 8, -6, 0] } : undefined}
          transition={
            animate
              ? { duration: 5, repeat: Infinity, ease: "easeInOut" }
              : undefined
          }
          className="flex h-6 w-6 items-center justify-center rounded-md sm:h-7 sm:w-7"
          style={{ backgroundColor: `${color}22`, color }}
        >
          <Sparkles size={13} strokeWidth={2} />
        </motion.span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--foreground-muted)] sm:text-xs">
          {t("aiAutoSorted")}
        </span>
        <span className="ml-auto">
          <StatusDot color={color} />
        </span>
      </div>

      <div className="flex flex-col gap-[8%]">
        {ROWS.map((row, i) => (
          <MiniCard
            key={row.tagKey}
            className="flex items-center gap-2 px-[6%] py-[6%]"
          >
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7px] font-bold sm:h-6 sm:w-6"
              style={{ backgroundColor: `${color}18`, color }}
            >
              {row.initial}
            </span>
            <span className="flex flex-1 flex-col gap-1">
              <span className={`h-1.5 rounded-full bg-white/20 ${row.subjectWidth}`} />
              <span className={`h-1 rounded-full bg-white/08 ${row.previewWidth}`} />
            </span>
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.35, delay: 0.4 + i * 0.25 }}
              className="shrink-0 rounded-full px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.08em] sm:text-[8px]"
              style={{ backgroundColor: `${color}22`, color }}
            >
              {t(row.tagKey)}
            </motion.span>
          </MiniCard>
        ))}
      </div>
    </div>
  );
}
