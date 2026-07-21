"use client";

import { motion, useReducedMotion, type Transition } from "motion/react";
import { ContactForm } from "@/components/contact/contact-form";

const EASE = [0.22, 1, 0.36, 1] as const;

const faqs = [
  {
    question: "What information do you need from me?",
    answer:
      "Just your name, email and a short description of what you need — everything else in the form is optional.",
  },
  {
    question: "Do you work with businesses outside Greece?",
    answer:
      "Yes — we work primarily with Greek businesses, but also with international small businesses.",
  },
  {
    question: "How quickly will you reply?",
    answer:
      "We read every enquiry personally and reply as soon as we can — there's no automated queue.",
  },
  {
    question: "What happens after I submit the form?",
    answer:
      "We'll get in touch using your preferred contact method to understand your business and suggest practical next steps.",
  },
];

export function ContactPageBody() {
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
    <section className="relative isolate overflow-hidden pb-24 sm:pb-32">
      <div className="site-container grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpInView}
          viewport={{ once: true, amount: 0.3 }}
          transition={fadeUpTransition()}
        >
          <h2 className="display-font text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            Frequently asked questions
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
