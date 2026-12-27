"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { useTranslations } from "next-intl";
import {
  Bot,
  CalendarDays,
  Globe2,
  MapPin,
  Share2,
  Workflow,
} from "lucide-react";
import { DashboardChart } from "@/components/home/laptop-showcase/dashboard-chart";

const CARDS = [
  { key: "website", icon: Globe2, labelKey: "website" as const, statusKey: "statusWebsite" as const, fromEcosystem: true },
  { key: "ai", icon: Bot, labelKey: "aiAssistant" as const, statusKey: "statusAi" as const, fromEcosystem: true },
  { key: "booking", icon: CalendarDays, labelKey: "booking" as const, statusKey: "statusBooking" as const, fromEcosystem: true },
  { key: "social", icon: Share2, labelKey: "social" as const, statusKey: "statusSocial" as const, fromEcosystem: true },
  { key: "googleBusiness", icon: MapPin, labelKey: "googleBusinessLabel" as const, statusKey: "statusGoogleBusiness" as const, fromEcosystem: false },
  { key: "automation", icon: Workflow, labelKey: "automationLabel" as const, statusKey: "statusAutomation" as const, fromEcosystem: false },
];

export function LaptopScreen({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const t = useTranslations("home.laptopShowcase");
  const tEcosystem = useTranslations("home.ecosystem");

  const wave0 = useTransform(progress, [0, 0.6], [0, 1]);
  const wave1 = useTransform(progress, [0.15, 0.75], [0, 1]);
  const wave2 = useTransform(progress, [0.3, 0.9], [0, 1]);
  const waves = [wave0, wave1, wave2, wave0, wave1, wave2];

  const headerOpacity = useTransform(progress, [0, 0.3], [0, 1]);
  const chartOpacity = useTransform(progress, [0.35, 0.8], [0, 1]);

  return (
    <div className="flex h-full w-full flex-col bg-[#101315] px-[4%] py-[4%]">
      <motion.div
        style={{ opacity: headerOpacity }}
        className="flex items-center justify-between"
      >
        <span className="text-[7px] font-bold tracking-[0.08em] text-[var(--foreground)] sm:text-[9px]">
          UNDER CTRL
        </span>
        <span className="flex items-center gap-1 text-[6px] font-semibold uppercase tracking-[0.1em] text-[var(--foreground-muted)] sm:text-[7px]">
          <span className="h-1 w-1 rounded-full bg-[var(--lime)] shadow-[0_0_6px_rgba(201,255,61,0.9)]" />
          {t("liveLabel")}
        </span>
      </motion.div>

      <motion.p
        style={{ opacity: headerOpacity }}
        className="display-font mt-[3%] text-[9px] font-semibold leading-tight tracking-[-0.02em] text-[var(--foreground)] sm:text-[12px]"
      >
        {t("title")}
      </motion.p>

      <div className="mt-[4%] grid flex-1 grid-cols-3 gap-[3%]">
        {CARDS.map((card, index) => {
          const Icon = card.icon;
          const label = card.fromEcosystem
            ? tEcosystem(card.labelKey)
            : t(card.labelKey);

          return (
            <motion.div
              key={card.key}
              style={{ opacity: waves[index] }}
              className="flex flex-col justify-between rounded-[4px] border border-white/[0.08] bg-white/[0.03] p-[6%]"
            >
              <Icon size={8} strokeWidth={2} className="text-[var(--cyan)] sm:h-[10px] sm:w-[10px]" />
              <div className="mt-[8%]">
                <p className="truncate text-[5.5px] font-semibold text-[var(--foreground)] sm:text-[7px]">
                  {label}
                </p>
                <p className="mt-[2%] truncate text-[5px] text-[var(--foreground-muted)] sm:text-[6px]">
                  {t(card.statusKey)}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        style={{ opacity: chartOpacity }}
        className="mt-[3%] flex h-[22%] flex-col justify-between rounded-[4px] border border-white/[0.08] bg-white/[0.03] p-[5%]"
      >
        <div className="flex items-center justify-between">
          <span className="text-[5.5px] font-semibold text-[var(--foreground)] sm:text-[7px]">
            {tEcosystem("analytics")}
          </span>
          <span className="text-[5px] text-[var(--lime)] sm:text-[6px]">
            {t("statusAnalytics")}
          </span>
        </div>
        <div className="mt-[2%] h-[60%] w-full">
          <DashboardChart progress={progress} />
        </div>
      </motion.div>
    </div>
  );
}
