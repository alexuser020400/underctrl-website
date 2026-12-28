import { useTranslations } from "next-intl";
import { Reveal } from "@/components/portfolio/reveal";

export function PortfolioHero() {
  const t = useTranslations("portfolioPage");

  return (
    <section className="relative isolate pt-32 pb-12 sm:pt-40 sm:pb-16">
      <div
        aria-hidden="true"
        className="grid-background pointer-events-none absolute inset-0 -z-10"
      />
      <Reveal className="site-container">
        <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--foreground-secondary)]">
          <span className="h-2 w-2 rounded-full bg-[var(--lime)] shadow-[0_0_15px_rgba(201,255,61,0.8)]" />
          {t("badge")}
        </p>
        <h1 className="display-font text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">
          {t("headline")}
        </h1>
      </Reveal>
    </section>
  );
}
