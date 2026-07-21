"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Transition } from "motion/react";
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  CalendarDays,
  Globe2,
  MapPin,
  Share2,
  Zap,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    icon: Globe2,
    title: "Websites & Landing Pages",
    outcome:
      "A professional online presence that builds trust and turns visitors into enquiries.",
    span: true,
  },
  {
    icon: CalendarDays,
    title: "Online Booking",
    outcome: "Customers can book without repeated calls or messages.",
  },
  {
    icon: Zap,
    title: "Business Automations",
    outcome: "Less repetitive work and faster customer response.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    outcome:
      "Clearer understanding of what works and where improvements are needed.",
  },
  {
    icon: MapPin,
    title: "Google Business & Local",
    outcome: "More nearby customers can find and trust the business.",
  },
  {
    icon: Share2,
    title: "Social Media Content",
    outcome: "A more consistent and professional social media presence.",
  },
  {
    icon: Bot,
    title: "AI-Assisted Workflows",
    outcome:
      "AI is used only where it saves time or improves customer experience.",
  },
];

export function ServicesOverviewSection() {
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
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10rem] top-[4rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-[var(--lime)]/[0.03] blur-[100px]"
      />

      <div className="site-container">
        <div className="max-w-3xl">
          <motion.h2
            id="services-heading"
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.3 }}
            transition={fadeUpTransition()}
            className="display-font max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl"
          >
            One connected system for everything your business runs on.
          </motion.h2>

          <motion.p
            initial={fadeUpInitial}
            whileInView={fadeUpInView}
            viewport={{ once: true, amount: 0.3 }}
            transition={fadeUpTransition(0.08)}
            className="mt-6 max-w-xl text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-lg sm:leading-8"
          >
            From your website to bookings, marketing and reporting — each
            service is built to work with the others, not around them.
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:mt-20 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, outcome, span }, index) => {
            const accent = index % 2 === 0 ? "cyan" : "lime";

            return (
              <motion.div
                key={title}
                initial={fadeUpInitial}
                whileInView={fadeUpInView}
                viewport={{ once: true, amount: 0.3 }}
                transition={fadeUpTransition(0.05 * (index % 4))}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#1e2226]/80 p-6 sm:p-7 ${
                  span ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <motion.span
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -4, 0] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 4.5 + (index % 3) * 0.5,
                          delay: index * 0.15,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    accent === "lime"
                      ? "bg-[var(--lime)]/12 text-[var(--lime)]"
                      : "bg-[var(--cyan)]/12 text-[var(--cyan)]"
                  }`}
                >
                  <Icon size={22} strokeWidth={1.8} />
                </motion.span>

                <h3 className="display-font mt-5 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                  {title}
                </h3>

                <p className="mt-3 max-w-sm text-[0.95rem] leading-7 text-[var(--foreground-secondary)]">
                  {outcome}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={fadeUpInitial}
          whileInView={fadeUpInView}
          viewport={{ once: true, amount: 0.3 }}
          transition={fadeUpTransition(0.1)}
          className="mt-12 sm:mt-14"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--lime)]"
          >
            See all services
            <ArrowUpRight
              aria-hidden="true"
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
