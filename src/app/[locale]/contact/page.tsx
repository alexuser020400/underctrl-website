import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactPageBody } from "@/components/contact/contact-page-body";
import { buildAlternates, buildSocialMetadata } from "@/lib/seo";

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  const title = t("metaTitle");
  const description = t("metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/contact"),
    ...buildSocialMetadata(locale, title, description, await parent),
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
