import { useTranslations } from "next-intl";
import { Reveal } from "@/components/portfolio/reveal";
import { ServiceTags } from "@/components/portfolio/service-tags";
import type { Locale, Project } from "@/content/projects/types";

export function CaseStudyOverview({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const t = useTranslations("portfolioPage");

  return (
    <section className="py-20 sm:py-28">
      <div className="site-container grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--lime)]">
            {t("aboutHeading")}
          </h2>
          <p className="display-font mt-5 text-2xl font-medium leading-snug tracking-[-0.02em] sm:text-[2rem]">
            {project.about[locale]}
          </p>
          <dl className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-[1fr_1.6fr]">
            <div>
              <dt className="text-sm text-[var(--foreground-secondary)]">
                {t("locationLabel")}
              </dt>
              <dd className="mt-2 font-semibold">{project.location[locale]}</dd>
            </div>
            <div>
              <dt className="text-sm text-[var(--foreground-secondary)]">
                {t("servicesLabel")}
              </dt>
              <dd className="mt-3">
                <ServiceTags
                  services={project.services.map((service) => service[locale])}
                />
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--cyan)]">
            {t("goalsHeading")}
          </h2>
          <ol className="mt-5 border-t border-white/10">
            {project.goals.map((goal, index) => (
              <li
                key={goal.en}
                className="flex items-baseline gap-5 border-b border-white/10 py-6"
              >
                <span
                  aria-hidden="true"
                  className="display-font text-lg font-semibold text-[var(--foreground-secondary)]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="display-font text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl">
                  {goal[locale]}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
