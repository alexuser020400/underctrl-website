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
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-[1fr_1.6fr]">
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
      </div>
    </section>
  );
}
