import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { buildAlternates } from "@/lib/seo";

const routes = ["/", "/services", "/portfolio", "/about", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) =>
    routing.locales.map((locale) => {
      const { canonical, languages } = buildAlternates(locale, route);

      return { url: canonical, alternates: { languages } };
    }),
  );
}
