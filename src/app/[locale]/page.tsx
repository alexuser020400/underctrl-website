import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import { BusinessProblemsSection } from "@/components/home/business-problems-section";
import { ContactSection } from "@/components/home/contact-section";
import { HeroSection } from "@/components/home/hero-section";
import { LaptopShowcase } from "@/components/home/laptop-showcase/laptop-showcase";
import { ServicesOverviewSection } from "@/components/home/services-overview-section";
import { buildAlternates, buildSocialMetadata } from "@/lib/seo";

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const title = t("metaTitle");
  const description = t("metaDescription");

  return {
    // The layout's title template does not apply to a page in its own segment.
    title: { absolute: `${title} | Under Ctrl` },
    description,
    alternates: buildAlternates(locale, "/"),
    ...buildSocialMetadata(locale, title, description, await parent),
  };
}

export default function Home() {
  return (
    <main>
      <HeroSection />
      <BusinessProblemsSection />
      <LaptopShowcase />
      <ServicesOverviewSection />
      <ContactSection />
    </main>
  );
}
