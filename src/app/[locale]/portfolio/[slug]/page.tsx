import type { Metadata, ResolvingMetadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CaseStudyFeatures } from "@/components/portfolio/case-study-features";
import { CaseStudyHero } from "@/components/portfolio/case-study-hero";
import { CaseStudyMobile } from "@/components/portfolio/case-study-mobile";
import { CaseStudyNav } from "@/components/portfolio/case-study-nav";
import { CaseStudyOverview } from "@/components/portfolio/case-study-overview";
import { PortfolioCta } from "@/components/portfolio/portfolio-cta";
import { getNextProject, getProject, projects } from "@/content/projects";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildSocialMetadata } from "@/lib/seo";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map(({ slug }) => ({ locale, slug })),
  );
}

export async function generateMetadata(
  { params }: { params: Params },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !hasLocale(routing.locales, locale)) return {};

  const title = project.seo.title[locale];
  const description = project.seo.description[locale];
  const social = buildSocialMetadata(locale, title, description, await parent);
  const { src, alt } = project.shareImage;

  return {
    title,
    description,
    alternates: buildAlternates(locale, `/portfolio/${slug}`),
    ...social,
    openGraph: {
      ...social.openGraph,
      images: [
        { url: src.src, width: src.width, height: src.height, alt: alt[locale] },
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <main>
      <CaseStudyHero project={project} locale={locale} />
      <CaseStudyOverview project={project} locale={locale} />
      <CaseStudyFeatures project={project} locale={locale} />
      <CaseStudyMobile project={project} locale={locale} />
      <PortfolioCta />
      <CaseStudyNav next={getNextProject(slug)} />
    </main>
  );
}
