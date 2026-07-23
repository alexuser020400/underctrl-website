"use client";

import { motion } from "motion/react";
import { MapPin, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { MiniCard, StatusDot, useSceneMotion } from "@/components/services/visuals/visual-chrome";

const STARS = Array.from({ length: 5 });

export function LocalBusinessVisual({ color }: { color: string }) {
  const { animate } = useSceneMotion();
  const t = useTranslations("servicesPage.visuals");

  return (
    <div className="flex h-full w-full flex-col gap-[6%]">
      <MiniCard className="flex items-center justify-between gap-2 px-[6%] py-[5%]">
        <div className="flex flex-col gap-1">
          <span className="h-1.5 w-16 rounded-full bg-white/14 sm:w-20" />
          <span className="h-1 w-10 rounded-full bg-white/10 sm:w-12" />
        </div>
        <span className="flex items-center gap-1 rounded-full px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.06em] sm:text-[8px]" style={{ backgroundColor: `${color}22`, color }}>
          <StatusDot color={color} />
          {t("localOpenNow")}
        </span>
      </MiniCard>

      <MiniCard className="relative flex-1 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <MapPin size={22} strokeWidth={1.8} fill={`${color}33`} style={{ color }} />
        </motion.div>
        {animate && (
          <motion.span
            className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-[85%] rounded-full"
            style={{ border: `1px solid ${color}` }}
            animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
          />
        )}
      </MiniCard>

      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-0.5">
          {STARS.map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.25, delay: 0.4 + i * 0.08 }}
            >
              <Star size={10} strokeWidth={0} fill={color} />
            </motion.span>
          ))}
        </div>
        <span className="h-1 flex-1 max-w-[60px] rounded-full bg-white/10">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="block h-full origin-left rounded-full"
            style={{ backgroundColor: color, width: "78%" }}
          />
        </span>
      </div>
    </div>
  );
}
