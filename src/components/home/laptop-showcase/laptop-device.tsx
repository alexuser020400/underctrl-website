"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { LaptopScreen } from "@/components/home/laptop-showcase/laptop-screen";

interface LaptopDeviceProps {
  groupRotateX: MotionValue<number>;
  groupRotateY: MotionValue<number>;
  groupScale: MotionValue<number>;
  groupY: MotionValue<string>;
  lidRotate: MotionValue<number>;
  screenGlow: MotionValue<number>;
  contentProgress: MotionValue<number>;
}

/**
 * A flat "sprite" pseudo-3D laptop: the lid and base are two rounded panels
 * stacked in normal flow, hinged with an independent rotateX on the lid.
 * The whole assembly then rotates as one rigid group (groupRotateX/Y) inside
 * a `perspective` ancestor, which is what sells the 3D turn — no true
 * volumetric geometry is modeled.
 */
export function LaptopDevice({
  groupRotateX,
  groupRotateY,
  groupScale,
  groupY,
  lidRotate,
  screenGlow,
  contentProgress,
}: LaptopDeviceProps) {
  const shadowOpacity = useTransform(groupScale, [0.55, 1], [0.25, 0.55]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        y: groupY,
        scale: groupScale,
        rotateX: groupRotateX,
        rotateY: groupRotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative mx-auto w-[240px] sm:w-[320px] lg:w-[420px]"
    >
      <motion.div
        style={{ opacity: screenGlow }}
        className="hidden pointer-events-none absolute left-1/2 top-[6%] h-32 w-[130%] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#4d6bff] via-[#8b5cf6] to-[#4d6bff] blur-[55px] sm:block"
      />

      {/* Lid: bezel + screen, hinges open around its bottom edge */}
      <motion.div
        style={{ rotateX: lidRotate, transformOrigin: "bottom center" }}
        className="relative aspect-[16/10.4] w-full rounded-t-[10%] rounded-b-[3%] border border-white/10 bg-gradient-to-b from-[#2a2e33] to-[#1a1d20] p-[3%] shadow-[0_25px_60px_rgba(0,0,0,0.45)]"
      >
        <span className="absolute left-1/2 top-[1.1%] h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-black/60" />
        <div className="relative h-full w-full overflow-hidden rounded-[6px] bg-[#0c0e10]">
          <LaptopScreen progress={contentProgress} />
        </div>
      </motion.div>

      {/* Hinge seam */}
      <div className="relative z-10 mx-auto h-[3px] w-[88%] rounded-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      {/* Base: keyboard deck + trackpad, drawn with a single SVG pattern */}
      <div
        className="relative aspect-[16/7.5] w-full rounded-b-[6%] rounded-t-[2%] border border-white/10 bg-gradient-to-b from-[#24282c] to-[#16191c] shadow-[0_18px_45px_rgba(0,0,0,0.4)]"
        style={{ transform: "rotateX(46deg)", transformOrigin: "top center" }}
      >
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <defs>
            <pattern id="laptop-keyboard-pattern" width="8" height="8" patternUnits="userSpaceOnUse">
              <rect x="0.8" y="0.8" width="6" height="6" rx="1.1" fill="rgba(255,255,255,0.045)" />
            </pattern>
          </defs>
          <rect x="7%" y="12%" width="86%" height="48%" rx="6" fill="url(#laptop-keyboard-pattern)" />
          <rect x="33%" y="66%" width="34%" height="22%" rx="8" fill="rgba(255,255,255,0.035)" />
        </svg>
      </div>

      <motion.div
        style={{ opacity: shadowOpacity }}
        className="pointer-events-none absolute -bottom-4 left-1/2 h-6 w-[85%] -translate-x-1/2 rounded-full bg-black blur-[18px]"
      />
    </motion.div>
  );
}
