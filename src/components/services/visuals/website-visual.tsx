"use client";

import { motion } from "motion/react";
import { useSceneMotion } from "@/components/services/visuals/visual-chrome";

export function WebsiteVisual({ color }: { color: string }) {
  const { animate } = useSceneMotion();

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 14, rotate: -6 }}
        whileInView={{ opacity: 1, y: 0, rotate: -6 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute bottom-[2%] right-[2%] flex h-[64%] w-[24%] flex-col gap-[9%] rounded-2xl border border-white/10 bg-[#15181b] px-[10%] pt-[9%] shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
      >
        <span className="mx-auto h-[3px] w-[30%] rounded-full bg-white/15" />
        <span
          className="h-[26%] rounded-lg"
          style={{ backgroundColor: `${color}30`, border: `1px solid ${color}45` }}
        />
        <span className="h-[9%] w-[85%] rounded-full bg-white/12" />
        <span className="h-[9%] w-[60%] rounded-full bg-white/12" />
        <span className="h-[9%] w-[70%] rounded-full bg-white/08" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex h-full w-[86%] overflow-hidden rounded-xl border border-white/10 bg-[#15181b] shadow-[0_25px_55px_rgba(0,0,0,0.45)]"
      >
        <div className="flex w-full flex-col">
          <div className="flex shrink-0 items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.03] px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
            <span className="ml-2 h-[6px] max-w-[90px] flex-1 rounded-full bg-white/[0.06]" />
          </div>

          <div className="flex min-h-0 flex-1">
            <div className="flex w-[16%] shrink-0 flex-col items-center gap-[10%] border-r border-white/[0.06] bg-white/[0.015] py-[8%]">
              <span
                className="h-2.5 w-2.5 rounded-md"
                style={{ backgroundColor: `${color}50` }}
              />
              <span className="h-2 w-2 rounded-md bg-white/10" />
              <span className="h-2 w-2 rounded-md bg-white/10" />
              <span className="h-2 w-2 rounded-md bg-white/10" />
            </div>

            <div className="flex flex-1 flex-col gap-[7%] p-[6%]">
              <motion.span
                animate={animate ? { y: [0, -3, 0] } : undefined}
                transition={
                  animate
                    ? { duration: 5, repeat: Infinity, ease: "easeInOut" }
                    : undefined
                }
                className="h-[38%] rounded-lg"
                style={{
                  backgroundColor: `${color}22`,
                  border: `1px solid ${color}45`,
                }}
              />
              <div className="grid flex-1 grid-cols-2 gap-[7%]">
                <motion.span
                  animate={animate ? { y: [0, -2, 0] } : undefined}
                  transition={
                    animate
                      ? {
                          duration: 4.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.2,
                        }
                      : undefined
                  }
                  className="flex flex-col justify-end gap-1 rounded-lg bg-white/[0.05] p-[10%]"
                >
                  <span className="h-1 w-[70%] rounded-full bg-white/14" />
                  <span className="h-1 w-[45%] rounded-full bg-white/10" />
                </motion.span>
                <motion.span
                  animate={animate ? { y: [0, -2, 0] } : undefined}
                  transition={
                    animate
                      ? {
                          duration: 4.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.4,
                        }
                      : undefined
                  }
                  className="flex flex-col justify-end gap-1 rounded-lg bg-white/[0.05] p-[10%]"
                >
                  <span className="h-1 w-[65%] rounded-full bg-white/14" />
                  <span className="h-1 w-[40%] rounded-full bg-white/10" />
                </motion.span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
