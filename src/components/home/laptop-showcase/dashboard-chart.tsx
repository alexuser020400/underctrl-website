"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

const LINE_PATH =
  "M2 46 C 24 50, 40 22, 62 30 S 104 48, 126 26 S 168 6, 216 12";
const FILL_PATH = `${LINE_PATH} L 216 60 L 2 60 Z`;

export function DashboardChart({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const lineOpacity = useTransform(progress, [0, 0.25], [0, 1]);
  const fillOpacity = useTransform(progress, [0, 0.4], [0, 0.16]);

  return (
    <svg
      viewBox="0 0 220 64"
      preserveAspectRatio="none"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="dashboard-chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.path d={FILL_PATH} fill="url(#dashboard-chart-fill)" style={{ opacity: fillOpacity }} />

      <motion.path
        d={LINE_PATH}
        fill="none"
        stroke="var(--lime)"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{ pathLength: progress, opacity: lineOpacity }}
      />
    </svg>
  );
}
