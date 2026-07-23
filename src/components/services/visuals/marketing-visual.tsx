"use client";

import { motion } from "motion/react";
import { TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { MiniCard, useSceneMotion } from "@/components/services/visuals/visual-chrome";

const CARDS = [
  { rotate: -6, delay: 0 },
  { rotate: 3, delay: 0.15 },
  { rotate: -2, delay: 0.3 },
];

export function MarketingVisual({ color }: { color: string }) {
  const { animate } = useSceneMotion();
  const t = useTranslations("servicesPage.visuals");

  return (
    <div className="flex h-full w-full flex-col justify-center gap-[7%]">
      <div className="flex items-end justify-center gap-[5%]">
        {CARDS.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 18, rotate: card.rotate }}
            whileInView={{ opacity: 1, y: 0, rotate: card.rotate }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: card.delay }}
          >
            <motion.div
              animate={animate ? { y: [0, -4, 0] } : undefined}
              transition={
                animate
                  ? {
                      duration: 4 + i * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.3,
                    }
                  : undefined
              }
              className="flex h-20 w-14 flex-col gap-1.5 rounded-lg border border-white/10 bg-[#15181b] p-2 shadow-[0_14px_30px_rgba(0,0,0,0.4)] sm:h-24 sm:w-16"
            >
              <span
                className="h-[55%] rounded-md"
                style={{ backgroundColor: `${color}22`, border: `1px solid ${color}40` }}
              />
              <span className="h-1 w-[80%] rounded-full bg-white/12" />
              <span className="h-1 w-[55%] rounded-full bg-white/12" />
            </motion.div>
          </motion.div>
        ))}
      </div>

      <MiniCard className="flex items-center gap-2 self-center px-[5%] py-[3%]">
        <TrendingUp size={12} strokeWidth={2.2} style={{ color }} />
        <span className="text-[8px] font-semibold text-[var(--foreground-secondary)] sm:text-[9px]">
          {t("marketingTrend")}
        </span>
      </MiniCard>
    </div>
  );
}
