import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ServicesHero } from "@/components/services/services-hero";
import { ServiceDetailList } from "@/components/services/service-detail-list";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicesPage" });

  return {
    title: t("badge"),
    description: t("paragraph"),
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
