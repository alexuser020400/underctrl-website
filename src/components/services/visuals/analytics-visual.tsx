"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { MiniCard, StatusDot } from "@/components/services/visuals/visual-chrome";

const KPIS = [
  { labelKey: "analyticsVisits", fill: 62 },
  { labelKey: "analyticsEnquiries", fill: 84 },
  { labelKey: "analyticsLeads", fill: 45 },
] as const;

export function AnalyticsVisual({ color }: { color: string }) {
  const t = useTranslations("servicesPage.visuals");

  return (
    <div className="flex h-full w-full flex-col justify-center gap-[6%]">
      <div className="grid grid-cols-3 gap-[5%]">
        {KPIS.map((kpi, i) => (
          <MiniCard key={kpi.labelKey} className="flex flex-col gap-[10%] px-[8%] py-[8%]">
            <span className="truncate text-[7px] font-semibold uppercase tracking-[0.06em] text-[var(--foreground-muted)] sm:text-[8px]">
              {t(kpi.labelKey)}
            </span>
            <span className="h-1 rounded-full bg-white/10">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.1 * i, ease: "easeOut" }}
                className="block h-full origin-left rounded-full"
                style={{ width: `${kpi.fill}%`, backgroundColor: color }}
              />
            </span>
          </MiniCard>
        ))}
      </div>

      <MiniCard className="flex flex-1 flex-col justify-between px-[6%] py-[6%]">
        <div className="flex items-center gap-1.5">
          <StatusDot color={color} />
          <span className="text-[7px] font-semibold uppercase tracking-[0.08em] text-[var(--foreground-muted)] sm:text-[8px]">
            {t("analyticsLive")}
          </span>
        </div>
        <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="mt-[4%] h-[60%] w-full">
          <motion.path
            d="M2 46 C 30 50, 45 20, 68 28 S 108 46, 130 24 S 172 8, 198 12"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </svg>
      </MiniCard>
    </div>
  );
}
