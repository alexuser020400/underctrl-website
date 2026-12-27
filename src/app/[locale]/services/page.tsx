import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import { ServicesHero } from "@/components/services/services-hero";
import { ServiceDetailList } from "@/components/services/service-detail-list";
import { buildAlternates, buildSocialMetadata } from "@/lib/seo";

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicesPage" });
  const title = t("metaTitle");
  const description = t("metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/services"),
    ...buildSocialMetadata(locale, title, description, await parent),
  };
}

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServiceDetailList />
    </main>
  );
}
