"use client";

import { motion, useReducedMotion, type Transition } from "motion/react";
import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { ContactForm } from "@/components/contact/contact-form";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  const t = useTranslations("home.contact");
  const prefersReducedMotion = useReducedMotion();

  const fadeUpInitial = prefersReducedMotion
    ? { opacity: 0, y: 0 }
    : { opacity: 0, y: 20 };
  const fadeUpInView = prefersReducedMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0 };

  function fadeUpTransition(delay = 0, duration = 0.6): Transition {
    return {
      duration: prefersReducedMotion ? 0.3 : duration,
      delay: prefersReducedMotion ? 0 : delay,
      ease: EASE,
    };
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate scroll-mt-24 overflow-hidden py-24 sm:scroll-mt-28 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="hidden pointer-events-none absolute right-[-10rem] bottom-[-6rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-[var(--cyan)]/[0.04] blur-[110px] sm:block"
      />

      <div className="site-container grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <motion.h2
            id="contact-heading"
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.3 }}
            transition={fadeUpTransition()}
            className="display-font max-w-md text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl"
          >
            {t("headline")}
          </motion.h2>

          <motion.p
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.3 }}
            transition={fadeUpTransition(0.08)}
            className="mt-6 max-w-md text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-lg sm:leading-8"
          >
            {t("paragraph")}
          </motion.p>

          <motion.div
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.3 }}
            transition={fadeUpTransition(0.16)}
            className="mt-10 flex items-center gap-3 text-sm text-[var(--foreground-secondary)]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--lime)]/12 text-[var(--lime)]">
              <Mail size={18} strokeWidth={1.8} />
            </span>
            <span>
              {t("emailPrompt")}{" "}
              <a
                href="mailto:hello@underctrl.gr"
                className="font-semibold text-[var(--foreground)] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[var(--lime)] hover:decoration-[var(--lime)]"
              >
                hello@underctrl.gr
              </a>
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpInView}
          viewport={{ once: true, amount: 0.3 }}
          transition={fadeUpTransition(0.1, 0.7)}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
