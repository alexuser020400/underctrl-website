import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PortfolioEmptyState } from "@/components/portfolio/portfolio-empty-state";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "portfolioPage" });

  return {
    title: t("badge"),
    description: t("description"),
    alternates: buildAlternates(locale, "/portfolio"),
  };
}

export default function PortfolioPage() {
  return (
    <main>
      <PortfolioEmptyState />
    </main>
  );
}
