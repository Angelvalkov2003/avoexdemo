export type Locale = "en" | "bg" | "nl" | "de" | "es";

/** The pages every locale has: the chooser home and the two tracks. */
export type Page = "home" | "websites" | "software";

export const LOCALES: Locale[] = ["en", "nl", "de", "es", "bg"];
export const PAGES: Page[] = ["home", "websites", "software"];

export const LOCALE_META: Record<
  Locale,
  { path: string; code: string; nativeLabel: string; ogLocale: string }
> = {
  en: { path: "/", code: "EN", nativeLabel: "English", ogLocale: "en_US" },
  nl: { path: "/nl", code: "NL", nativeLabel: "Nederlands", ogLocale: "nl_NL" },
  de: { path: "/de", code: "DE", nativeLabel: "Deutsch", ogLocale: "de_DE" },
  es: { path: "/es", code: "ES", nativeLabel: "Español", ogLocale: "es_ES" },
  bg: { path: "/bg", code: "BG", nativeLabel: "Български", ogLocale: "bg_BG" },
};

export function localePath(locale: Locale): string {
  return LOCALE_META[locale].path;
}

/** Path of a page in a locale: "/", "/websites", "/bg", "/bg/software"… */
export function pagePath(locale: Locale, page: Page = "home"): string {
  const base = LOCALE_META[locale].path;
  if (page === "home") return base;
  return base === "/" ? `/${page}` : `${base}/${page}`;
}

export function alternateLanguages(page: Page = "home"): Record<string, string> {
  const languages: Record<string, string> = Object.fromEntries(
    LOCALES.map((code) => [code, pagePath(code, page)]),
  );
  languages["x-default"] = pagePath("en", page);
  return languages;
}
