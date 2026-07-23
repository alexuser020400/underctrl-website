"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/button-link";

export function FloatingContactButton() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [nearFooter, setNearFooter] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setPastHero(latest > window.innerHeight * 0.6);
  });

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setNearFooter(entry.isIntersecting),
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(footer);

    return () => observer.disconnect();
  }, [pathname]);

  const visible = pastHero && !nearFooter && pathname !== "/contact";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.4 }}
          className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 sm:bottom-6"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <ButtonLink href="/contact">{t("startProject")}</ButtonLink>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
