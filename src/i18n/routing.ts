import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["el", "en"],
  defaultLocale: "el",
  localePrefix: "always",
  // hreflang is declared in page metadata and the sitemap (see lib/seo.ts).
  // next-intl's extra Link header used a conflicting x-default that redirects.
  alternateLinks: false,
});
