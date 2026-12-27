import type { Metadata, ResolvedMetadata } from "next";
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

/**
 * Page-specific Open Graph and Twitter text. A page that sets `openGraph`
 * replaces the layout's whole object, so the shared fields are repeated here
 * and the existing share image is carried over from the parent metadata.
 */
export function buildSocialMetadata(
  locale: string,
  title: string,
  description: string,
  parent: ResolvedMetadata,
): Pick<Metadata, "openGraph" | "twitter"> {
  const socialTitle = `${title} | Under Ctrl`;

  return {
    openGraph: {
      title: socialTitle,
      description,
      url: "./",
      siteName: "Under Ctrl",
      locale: locale === "el" ? "el_GR" : "en_US",
      type: "website",
      images: parent.openGraph?.images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}
