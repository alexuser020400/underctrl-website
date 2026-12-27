import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { PhoneFrame } from "@/components/portfolio/device-frame";
import { DeviceStage } from "@/components/portfolio/device-stage";
import { Reveal } from "@/components/portfolio/reveal";
import type { Locale, Project } from "@/content/projects/types";

export function CaseStudyMobile({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const t = useTranslations("portfolioPage");

  return (
    <>
      <section className="pt-20 sm:pt-28">
        <div className="site-container">
          <Reveal className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <h2 className="display-font text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl">
              {t("mobileHeading")}
            </h2>
            <p className="max-w-md text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-base sm:leading-8">
              {t("mobileParagraph")}
            </p>
          </Reveal>

          <Reveal className="mt-12 sm:mt-16">
            <DeviceStage accent={project.accent}>
              <ul className="grid grid-cols-2 gap-x-[6%] gap-y-8 px-[7%] py-[9%] sm:grid-cols-4 sm:gap-x-[3.5%] sm:px-[5%] sm:pt-[6%] sm:pb-[9%]">
                {project.mobileScreens.map((screen, index) => (
                  <li
                    key={screen.alt.en}
                    className={index % 2 === 1 ? "translate-y-[6%]" : ""}
                  >
                    <PhoneFrame
                      image={screen}
                      locale={locale}
                      sizes="(min-width: 1240px) 250px, (min-width: 640px) 20vw, 38vw"
                    />
                  </li>
                ))}
              </ul>
            </DeviceStage>
          </Reveal>
        </div>
      </section>

      <section className="pt-20 sm:pt-28">
        <Reveal className="site-container grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 className="display-font text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
            {t("deliverablesHeading")}
          </h2>
          <ul className="grid border-t border-white/10 sm:grid-cols-2 sm:gap-x-10">
            {project.deliverables.map((item) => (
              <li
                key={item.en}
                className="flex items-center gap-3 border-b border-white/10 py-4"
              >
                <Check
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 text-[var(--lime)]"
                />
                {item[locale]}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
