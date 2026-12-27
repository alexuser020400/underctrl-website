import { useTranslations } from "next-intl";
import { BrowserFrame, PhoneFrame } from "@/components/portfolio/device-frame";
import { DeviceStage } from "@/components/portfolio/device-stage";
import { Reveal } from "@/components/portfolio/reveal";
import type { Locale, Project, ProjectFeature } from "@/content/projects/types";

function FeatureMedia({
  feature,
  project,
  locale,
}: {
  feature: ProjectFeature;
  project: Project;
  locale: Locale;
}) {
  const host = new URL(project.url).host;
  const sizes = "(min-width: 1240px) 680px, (min-width: 1024px) 55vw, 88vw";
  const { overlay } = feature;

  if (!overlay) {
    return (
      <DeviceStage accent={project.accent} className="p-[6%]">
        <BrowserFrame
          image={feature.desktop}
          locale={locale}
          address={host}
          sizes={sizes}
        />
      </DeviceStage>
    );
  }

  if (overlay.device === "mobile") {
    return (
      <DeviceStage accent={project.accent} className="p-[6%]">
        <div className="w-[90%]">
          <BrowserFrame
            image={feature.desktop}
            locale={locale}
            address={host}
            sizes={sizes}
          />
        </div>
        <div className="absolute right-[5%] bottom-[6%] w-[25%]">
          <PhoneFrame image={overlay.image} locale={locale} sizes="22vw" />
        </div>
      </DeviceStage>
    );
  }

  return (
    <DeviceStage accent={project.accent} className="p-[6%]">
      <div className="w-[82%]">
        <BrowserFrame
          image={feature.desktop}
          locale={locale}
          address={host}
          sizes={sizes}
        />
      </div>
      <div className="relative -mt-[24%] ml-auto w-[82%]">
        <BrowserFrame
          image={overlay.image}
          locale={locale}
          address={host}
          sizes={sizes}
        />
      </div>
    </DeviceStage>
  );
}

export function CaseStudyFeatures({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const t = useTranslations("portfolioPage");

  return (
    <section
      aria-labelledby="features-heading"
      className="border-t border-white/[0.08] bg-[#111416] py-20 sm:py-28"
    >
      <div className="site-container">
        <Reveal>
          <h2
            id="features-heading"
            className="display-font max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-6xl"
          >
            {t("featuresHeading")}
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-20 sm:mt-20 sm:gap-28">
          {project.features.map((feature, index) => (
            <Reveal
              key={feature.title.en}
              className={`grid gap-8 lg:items-center lg:gap-16 ${
                index % 2 === 0
                  ? "lg:grid-cols-[1.6fr_1fr]"
                  : "lg:grid-cols-[1fr_1.6fr]"
              }`}
            >
              <FeatureMedia
                feature={feature}
                project={project}
                locale={locale}
              />
              <div className={index % 2 === 0 ? "" : "lg:order-first"}>
                <h3 className="display-font text-2xl font-semibold leading-tight tracking-[-0.03em] text-balance sm:text-4xl">
                  {feature.title[locale]}
                </h3>
                <p className="mt-4 max-w-md text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-base sm:leading-8">
                  {feature.body[locale]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
