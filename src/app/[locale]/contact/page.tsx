import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactPageBody } from "@/components/contact/contact-page-body";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });

  return {
    title: t("badge"),
    description: t("paragraph"),
    alternates: buildAlternates(locale, "/contact"),
  };
}

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactPageBody />
    </main>
  );
}
