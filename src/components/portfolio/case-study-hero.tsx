import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BrowserFrame, PhoneFrame } from "@/components/portfolio/device-frame";
import { DeviceStage } from "@/components/portfolio/device-stage";
import { Reveal } from "@/components/portfolio/reveal";
import { ScrollDrift } from "@/components/portfolio/scroll-drift";
import type { Locale, Project } from "@/content/projects/types";

export function CaseStudyHero({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const t = useTranslations("portfolioPage");
  const host = new URL(project.url).host;

  return (
    <section className="relative isolate pt-28 sm:pt-36">
      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10"
      />
      <div className="site-container">
        <Reveal>
          <Link
            href="/portfolio"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-[var(--foreground-secondary)] transition-colors hover:text-[var(--lime)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)]"
          >
            <ArrowLeft
              aria-hidden="true"
              size={17}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            {t("backToPortfolio")}
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--lime)]">
                {project.industry[locale]}
              </p>
              <h1 className="display-font mt-4 text-[clamp(3rem,11vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
                {project.name}
              </h1>
            </div>
            <div>
              <p className="max-w-xl text-lg leading-8 text-[var(--foreground)] sm:text-xl">
                {project.headline[locale]}
              </p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener"
                className="group mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--lime)] px-6 py-3 text-sm font-semibold transition duration-300 hover:scale-[1.03] hover:bg-[#d5ff68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)]"
                style={{ color: "#111315" }}
              >
                {t("visitSite")}
                <span className="sr-only">{t("opensInNewTab")}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </Reveal>

        <DeviceStage accent={project.accent} className="mt-12 sm:mt-16">
          <div className="relative mx-auto max-w-[1100px] px-[5%] pt-[7%] pb-[9%]">
            <div className="w-[93%]">
              <BrowserFrame
                image={project.hero.desktop}
                locale={locale}
                address={host}
                sizes="(min-width: 1240px) 920px, 84vw"
                eager
              />
            </div>
            <ScrollDrift className="absolute right-[4%] bottom-[5%] w-[24%] sm:w-[21%]">
              <PhoneFrame
                image={project.hero.mobile}
                locale={locale}
                sizes="(min-width: 1240px) 230px, 22vw"
                eager
              />
            </ScrollDrift>
          </div>
        </DeviceStage>
      </div>
    </section>
  );
}
