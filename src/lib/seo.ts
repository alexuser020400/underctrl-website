import { routing } from "@/i18n/routing";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.underctrl.gr"
).replace(/\/$/, "");

/**
 * Builds canonical + hreflang alternates for a locale-agnostic path
 * (e.g. "/", "/services"), covering every locale plus x-default.
 */
export function buildAlternates(locale: string, pathname: string) {
  const cleanPath = pathname === "/" ? "" : pathname;

  const languages = Object.fromEntries(
    routing.locales.map((loc) => [loc, `${SITE_URL}/${loc}${cleanPath}`]),
  );

  return {
    canonical: `${SITE_URL}/${locale}${cleanPath}`,
    languages: {
      ...languages,
      "x-default": `${SITE_URL}/${routing.defaultLocale}${cleanPath}`,
    },
  };
}
