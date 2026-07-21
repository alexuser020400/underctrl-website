"use client";

import { motion, useReducedMotion, type Transition } from "motion/react";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUpInitial = prefersReducedMotion
    ? { opacity: 0 }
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
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10rem] bottom-[-6rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-[var(--cyan)]/[0.04] blur-[110px]"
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
            Let&apos;s talk about your business.
          </motion.h2>

          <motion.p
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.3 }}
            transition={fadeUpTransition(0.08)}
            className="mt-6 max-w-md text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-lg sm:leading-8"
          >
            Tell us what&apos;s slowing your business down. We read every
            enquiry ourselves and reply with practical next steps, not a
            sales pitch.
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
            <span>Prefer email? Reach us directly and we&apos;ll take it from there.</span>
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
