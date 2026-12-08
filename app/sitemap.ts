import type { MetadataRoute } from "next";
import { LOCALES, PAGES, pagePath, type Locale, type Page } from "./i18n/locales";
import { SITE_URL } from "./site";

export const dynamic = "force-static";

const url = (locale: Locale, page: Page) => {
  const path = pagePath(locale, page);
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
};

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const languages: Record<string, string> = Object.fromEntries(LOCALES.map((code) => [code, url(code, page)]));
    languages["x-default"] = url("en", page);

    return LOCALES.map((locale) => ({
      url: url(locale, page),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page === "home" ? (locale === "en" ? 1 : 0.9) : 0.8,
      alternates: { languages },
    }));
  });
}
