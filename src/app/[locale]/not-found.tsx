import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main>
      <section className="relative isolate flex min-h-screen items-center overflow-hidden pt-24 sm:pt-32">
        <div
          aria-hidden="true"
          className="grid-background pointer-events-none absolute inset-0 -z-10"
        />

        <div className="site-container">
          <p className="display-font text-[var(--lime)] text-6xl font-semibold sm:text-8xl">
            404
          </p>
          <h1 className="display-font mt-4 max-w-xl text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {t("heading")}
          </h1>
          <p className="mt-5 max-w-md text-[0.98rem] leading-7 text-[var(--foreground-secondary)] sm:text-lg sm:leading-8">
            {t("paragraph")}
          </p>

          <div className="mt-9">
            <ButtonLink href="/">{t("button")}</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
