import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BrowserFrame, PhoneFrame } from "@/components/portfolio/device-frame";
import { DeviceStage } from "@/components/portfolio/device-stage";
import { ServiceTags } from "@/components/portfolio/service-tags";
import type { Locale, Project } from "@/content/projects/types";

export function ProjectCard({
  project,
  locale,
  featured,
}: {
  project: Project;
  locale: Locale;
  /** Full-width card with the text beside the name instead of below it. */
  featured: boolean;
}) {
  const t = useTranslations("portfolioPage");

  return (
    <article className="group relative">
      <DeviceStage
        accent={project.accent}
        className="transition-colors duration-500 group-focus-within:border-white/25 group-hover:border-white/25"
      >
        <div
          className={`relative px-[5%] ${featured ? "pt-[6%]" : "pt-[8%]"}`}
        >
          <div className="-mb-[4%] w-[82%] transition-transform duration-700 ease-out motion-safe:group-hover:-translate-y-2">
            <BrowserFrame
              image={project.cover.desktop}
              locale={locale}
              address={new URL(project.url).host}
              sizes={
                featured
                  ? "(min-width: 1240px) 920px, 74vw"
                  : "(min-width: 768px) 37vw, 74vw"
              }
              eager={featured}
            />
          </div>
          <div className="absolute right-[4%] bottom-[-6%] w-[20%] transition-transform duration-700 ease-out motion-safe:group-hover:-translate-y-5">
            <PhoneFrame
              image={project.cover.mobile}
              locale={locale}
              sizes="(min-width: 1240px) 250px, 20vw"
              eager={featured}
            />
          </div>
        </div>
      </DeviceStage>

      <div
        className={`mt-7 grid gap-5 sm:mt-9 ${featured ? "lg:grid-cols-[1fr_1fr] lg:gap-16" : ""}`}
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--lime)]">
            {project.industry[locale]}
          </p>
          <h2
            className={`display-font mt-3 font-semibold leading-none tracking-[-0.04em] ${featured ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"}`}
          >
            <Link
              href={`/portfolio/${project.slug}`}
              className="rounded-sm transition-colors after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[var(--lime)] focus-visible:after:ring-offset-4 focus-visible:after:ring-offset-[var(--background)] group-hover:text-[var(--lime)]"
            >
              {project.name}
            </Link>
          </h2>
        </div>

        <div>
          <p className="max-w-xl text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-lg sm:leading-8">
            {project.summary[locale]}
          </p>
          <ServiceTags
            services={project.services.map((service) => service[locale])}
            className="mt-5"
          />
          <p
            aria-hidden="true"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--lime)]"
          >
            {t("viewProject")}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </p>
        </div>
      </div>
    </article>
  );
}
