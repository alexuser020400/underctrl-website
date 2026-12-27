import type { Metadata, ResolvingMetadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";
import { routing } from "@/i18n/routing";
import { buildAlternates, buildSocialMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacyPage" });
  const title = t("badge");
  const description = t("paragraph");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/privacy"),
    ...buildSocialMetadata(locale, title, description, await parent),
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacyPage");

  return (
    <main>
      <section className="relative isolate flex min-h-screen items-center overflow-hidden pt-24 sm:pt-32">
        <div
          aria-hidden="true"
          className="grid-background pointer-events-none absolute inset-0 -z-10"
        />

        <div className="site-container max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[var(--lime)]">
            {t("badge")}
          </p>
          <h1 className="display-font mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {t("heading")}
          </h1>
          <p className="mt-6 text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-lg sm:leading-8">
            {t("paragraph")}
          </p>

          <div className="mt-9">
            <ButtonLink href="/contact">{t("button")}</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
