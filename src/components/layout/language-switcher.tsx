"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const flags: Record<string, string> = {
  el: "🇬🇷",
  en: "🇬🇧",
};

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");
  const otherLocale = locale === "el" ? "en" : "el";

  return (
    <Link
      href={pathname}
      locale={otherLocale}
      aria-label={t("changeLanguage")}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 text-xs font-semibold tracking-[0.12em] text-[var(--foreground-secondary)] transition-colors hover:text-white ${className}`}
    >
      <span aria-hidden="true">{flags[otherLocale]}</span>
      {otherLocale.toUpperCase()}
    </Link>
  );
}
