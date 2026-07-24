import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AboutHero } from "@/components/about/about-hero";
import { AboutContent } from "@/components/about/about-content";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });

  return {
    title: t("badge"),
    description: t("paragraph"),
    alternates: buildAlternates(locale, "/about"),
  };
}

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutContent />
    </main>
  );
}
