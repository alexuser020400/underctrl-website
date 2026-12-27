"use client";

import { useRef } from "react";
import { useSyncExternalStore } from "react";
import {
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useTranslations } from "next-intl";
import { LaptopDevice } from "@/components/home/laptop-showcase/laptop-device";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeToDesktopQuery(callback: () => void) {
  const mediaQueryList = window.matchMedia(DESKTOP_QUERY);
  mediaQueryList.addEventListener("change", callback);
  return () => mediaQueryList.removeEventListener("change", callback);
}

function getIsDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getIsDesktopServerSnapshot() {
  return false;
}

export function LaptopShowcase() {
  const t = useTranslations("home.laptopShowcase");
  const prefersReducedMotion = useHydratedReducedMotion();
  const isDesktop = useSyncExternalStore(
    subscribeToDesktopQuery,
    getIsDesktopSnapshot,
    getIsDesktopServerSnapshot,
  );

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.5,
    restDelta: 0.001,
  });

  // Desktop timeline: wide turn, small-to-large scale, full opening arc.
  const lidRotateDesktop = useTransform(progress, [0, 0.15, 0.55, 1], [80, 80, -4, -4]);
  const groupRotateYDesktop = useTransform(progress, [0.25, 0.75], [22, 0]);
  const groupRotateXDesktop = useTransform(progress, [0.25, 0.75], [14, 2]);
  const groupScaleDesktop = useTransform(progress, [0.4, 0.85], [0.62, 1.28]);
  const groupYDesktop = useTransform(
    progress,
    [0, 0.25, 0.75, 1],
    ["22vh", "14vh", "0vh", "0vh"],
  );

  // Mobile timeline: laptop starts closer to front-facing, smaller motion range.
  const lidRotateMobile = useTransform(progress, [0, 0.15, 0.55, 1], [55, 55, 0, 0]);
  const groupRotateYMobile = useTransform(progress, [0.25, 0.75], [8, 0]);
  const groupRotateXMobile = useTransform(progress, [0.25, 0.75], [6, 0]);
  const groupScaleMobile = useTransform(progress, [0.4, 0.85], [0.74, 1.05]);
  const groupYMobile = useTransform(
    progress,
    [0, 0.25, 0.75, 1],
    ["10vh", "6vh", "0vh", "0vh"],
  );

  const screenGlow = useTransform(progress, [0.4, 0.65], [0, 0.55]);
  const contentProgress = useTransform(progress, [0.45, 0.72], [0, 1]);

  // Fixed values for the reduced-motion / static branch below.
  const staticLidRotate = useMotionValue(-4);
  const staticGroupRotateX = useMotionValue(2);
  const staticGroupRotateY = useMotionValue(0);
  const staticGroupScale = useMotionValue(1);
  const staticGroupY = useMotionValue("0vh");
  const staticScreenGlow = useMotionValue(0.4);
  const staticContentProgress = useMotionValue(1);

  const ambientGlow = (
    <>
      <div
        aria-hidden="true"
        className="hidden pointer-events-none absolute left-1/2 top-[8%] h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-[#4d6bff]/[0.05] blur-[110px] sm:block"
      />
      <div
        aria-hidden="true"
        className="hidden pointer-events-none absolute bottom-[6%] right-[8%] h-[20rem] w-[20rem] rounded-full bg-[#8b5cf6]/[0.06] blur-[100px] sm:block"
      />
    </>
  );

  if (prefersReducedMotion) {
    return (
      <section className="relative isolate overflow-hidden py-20 sm:py-28">
        {ambientGlow}
        <p className="sr-only">{t("srDescription")}</p>
        <div
          style={{ perspective: "1600px" }}
          className="site-container flex justify-center py-6"
        >
          <LaptopDevice
            groupRotateX={staticGroupRotateX}
            groupRotateY={staticGroupRotateY}
            groupScale={staticGroupScale}
            groupY={staticGroupY}
            lidRotate={staticLidRotate}
            screenGlow={staticScreenGlow}
            contentProgress={staticContentProgress}
          />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative h-[170vh] sm:h-[210vh] lg:h-[270vh]"
    >
      <div className="sticky top-0 isolate flex h-screen items-center justify-center overflow-hidden">
        {ambientGlow}
        <p className="sr-only">{t("srDescription")}</p>
        <div
          style={{ perspective: isDesktop ? "1800px" : "1200px" }}
          className="site-container flex justify-center"
        >
          <LaptopDevice
            groupRotateX={isDesktop ? groupRotateXDesktop : groupRotateXMobile}
            groupRotateY={isDesktop ? groupRotateYDesktop : groupRotateYMobile}
            groupScale={isDesktop ? groupScaleDesktop : groupScaleMobile}
            groupY={isDesktop ? groupYDesktop : groupYMobile}
            lidRotate={isDesktop ? lidRotateDesktop : lidRotateMobile}
            screenGlow={screenGlow}
            contentProgress={contentProgress}
          />
        </div>
      </div>
    </section>
  );
}
