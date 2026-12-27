import { useTranslations } from "next-intl";
import { Reveal } from "@/components/portfolio/reveal";
import { ButtonLink } from "@/components/ui/button-link";

export function PortfolioCta() {
  const t = useTranslations("portfolioPage.cta");

  return (
    <section className="py-20 sm:py-28">
      <div className="site-container">
        <Reveal className="rounded-3xl border border-white/10 bg-[var(--surface-elevated)] px-6 py-14 text-center shadow-[0_40px_100px_rgba(0,0,0,0.4)] sm:px-12 sm:py-16">
          <h2 className="display-font mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            {t("heading")}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-balance text-[0.95rem] leading-7 text-[var(--foreground-secondary)]">
            {t("paragraph")}
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/contact">{t("button")}</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
