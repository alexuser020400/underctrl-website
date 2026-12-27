import type { Metadata, ResolvingMetadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PortfolioCta } from "@/components/portfolio/portfolio-cta";
import { PortfolioHero } from "@/components/portfolio/portfolio-hero";
import { ProjectCard } from "@/components/portfolio/project-card";
import { projects } from "@/content/projects";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildSocialMetadata } from "@/lib/seo";

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "portfolioPage" });
  const title = t("metaTitle");
  const description = t("metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/portfolio"),
    ...buildSocialMetadata(locale, title, description, await parent),
  };
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <main>
      <PortfolioHero />
      <section className="site-container grid gap-x-10 gap-y-20 md:grid-cols-2">
        {projects.map((project, index) => {
          // The first project leads; a last one left alone on its row also
          // takes the full width, so the grid never ends with a gap.
          const featured =
            index === 0 ||
            (index === projects.length - 1 && projects.length % 2 === 0);

          return (
            <div key={project.slug} className={featured ? "md:col-span-2" : ""}>
              <ProjectCard
                project={project}
                locale={locale}
                featured={featured}
              />
            </div>
          );
        })}
      </section>
      <PortfolioCta />
    </main>
  );
}
