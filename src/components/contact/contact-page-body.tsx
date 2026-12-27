"use client";

import { motion, useReducedMotion, type Transition } from "motion/react";
import { useTranslations } from "next-intl";
import { ContactForm } from "@/components/contact/contact-form";

const EASE = [0.22, 1, 0.36, 1] as const;

type Faq = { question: string; answer: string };

export function ContactPageBody() {
  const t = useTranslations("contactPage");
  const faqs = t.raw("faqs") as Faq[];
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
    <section className="relative isolate overflow-hidden pb-24 sm:pb-32">
      <div className="site-container grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpInView}
          viewport={{ once: true, amount: 0.3 }}
          transition={fadeUpTransition()}
        >
          <h2 className="display-font text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            {t("faqHeading")}
          </h2>

          <dl className="mt-8 flex flex-col gap-7">
            {faqs.map(({ question, answer }) => (
              <div key={question}>
                <dt className="font-semibold text-[var(--foreground)]">
                  {question}
                </dt>
                <dd className="mt-2 text-[0.95rem] leading-7 text-[var(--foreground-secondary)]">
                  {answer}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          id="contact-form"
          initial={fadeUpInitial}
          whileInView={fadeUpInView}
          viewport={{ once: true, amount: 0.3 }}
          transition={fadeUpTransition(0.1, 0.7)}
          className="scroll-mt-28 sm:scroll-mt-32"
        >
          <ContactForm headingLevel="h2" />
        </motion.div>
      </div>
    </section>
  );
}
