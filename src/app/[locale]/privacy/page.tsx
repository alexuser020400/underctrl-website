import type { Metadata, ResolvingMetadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { POLICY_UPDATED, privacyPolicy } from "@/content/privacy-policy";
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
  const description = t("metaDescription");

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/privacy"),
    ...buildSocialMetadata(locale, title, description, await parent),
  };
}

const linkClasses =
  "rounded-sm font-semibold text-[var(--foreground)] underline decoration-white/30 underline-offset-4 transition-colors hover:text-[var(--lime)] hover:decoration-[var(--lime)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lime)]";

const LINKS: Record<string, string> = {
  "hello@underctrl.gr": "mailto:hello@underctrl.gr",
  "www.dpa.gr": "https://www.dpa.gr",
};

/** Turns the contact address and the authority's site into links. */
function withLinks(text: string) {
  return text.split(/(hello@underctrl\.gr|www\.dpa\.gr)/).map((part, index) =>
    LINKS[part] ? (
      <a key={index} href={LINKS[part]} className={linkClasses}>
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("privacyPage");
  const { intro, sections } = privacyPolicy[locale];
  const updated = new Intl.DateTimeFormat(locale === "el" ? "el-GR" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(POLICY_UPDATED));

  return (
    <main className="relative isolate pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-x-0 top-0 -z-10 h-screen"
      />

      <div className="site-container">
        <div className="mx-auto max-w-3xl">
          <h1 className="display-font text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
            {t("badge")}
          </h1>
          <p className="mt-6 text-lg leading-8 text-[var(--foreground)]">
            {intro}
          </p>
          <p className="mt-4 text-sm text-[var(--foreground-secondary)]">
            {t("updatedLabel", { date: updated })}
          </p>

          <div className="mt-14 flex flex-col gap-12 text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-base sm:leading-8">
            {sections.map(({ id, title, paragraphs, items, closing }) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`${id}-heading`}
                className="scroll-mt-28 border-t border-white/10 pt-8"
              >
                <h2
                  id={`${id}-heading`}
                  className="display-font text-2xl font-semibold leading-tight tracking-[-0.03em] text-[var(--foreground)]"
                >
                  {title}
                </h2>
                {paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4">
                    {withLinks(paragraph)}
                  </p>
                ))}
                {items && (
                  <ul className="mt-4 flex list-disc flex-col gap-3 pl-5 marker:text-[var(--lime)]">
                    {items.map(({ term, text }) => (
                      <li key={text}>
                        {term && (
                          <strong className="font-semibold text-[var(--foreground)]">
                            {term}{" "}
                          </strong>
                        )}
                        {text}
                      </li>
                    ))}
                  </ul>
                )}
                {closing && <p className="mt-4">{withLinks(closing)}</p>}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
