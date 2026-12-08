import type { Metadata } from "next";
import type { Dictionary, Locale, Page } from "../i18n/dictionaries";
import { LOCALE_META, alternateLanguages, pagePath } from "../i18n/dictionaries";
import { SITE_NAME, SITE_URL } from "../site";
import { CONTACT } from "./contactLinks";

const KEYWORDS: Record<Locale, Record<Page, string[]>> = {
  en: {
    home: ["Avoex", "web design", "web development", "custom software", "AI automation", "software studio"],
    websites: ["website development", "website from €120", "online store development", "e-commerce", "SEO", "Google Ads", "Meta Ads", "marketing campaign"],
    software: ["custom software", "SaaS development", "AI automation", "management system", "e-learning platform", "system integration"],
  },
  bg: {
    home: ["Avoex", "изработка на уебсайт", "софтуер по поръчка", "AI автоматизации", "софтуерна компания София"],
    websites: ["изработка на уебсайт", "уебсайт от 120 евро", "изработка на онлайн магазин", "уеб дизайн", "SEO оптимизация", "Google реклама", "Facebook реклама", "маркетинг кампания"],
    software: ["софтуер по поръчка", "AI автоматизации", "система за управление", "SaaS", "платформа за онлайн обучение", "интеграции"],
  },
  nl: {
    home: ["Avoex", "webdesign", "webontwikkeling", "maatwerksoftware", "AI-automatisering", "softwarestudio"],
    websites: ["website laten maken", "website vanaf €120", "webshop laten maken", "webdesign", "SEO", "Google Ads", "Meta Ads", "marketingcampagne"],
    software: ["maatwerksoftware", "SaaS-ontwikkeling", "AI-automatisering", "beheersysteem", "e-learningplatform", "integraties"],
  },
  de: {
    home: ["Avoex", "Webdesign", "Webentwicklung", "Individualsoftware", "KI-Automatisierung", "Softwarestudio"],
    websites: ["Website erstellen lassen", "Website ab 120 €", "Onlineshop erstellen", "Webdesign", "SEO", "Google Ads", "Meta Ads", "Marketingkampagne"],
    software: ["Individualsoftware", "SaaS-Entwicklung", "KI-Automatisierung", "Verwaltungssystem", "E-Learning-Plattform", "Integrationen"],
  },
  es: {
    home: ["Avoex", "diseño web", "desarrollo web", "software a medida", "automatización con IA", "estudio de software"],
    websites: ["crear página web", "web desde 120 €", "tienda online", "diseño web", "SEO", "Google Ads", "Meta Ads", "campaña de marketing"],
    software: ["software a medida", "desarrollo SaaS", "automatización con IA", "sistema de gestión", "plataforma e-learning", "integraciones"],
  },
};

/** hreflang codes with region, matching the Open Graph locales. */
const HREFLANG: Record<Locale, string> = { en: "en", bg: "bg-BG", nl: "nl-NL", de: "de-DE", es: "es-ES" };

const TRACK = { websites: "web", software: "software" } as const;

function absoluteUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

function pageMeta(t: Dictionary, page: Page) {
  return page === "home" ? t.meta : t.tracks[TRACK[page]].meta;
}

export function ogImagePath(locale: Locale, page: Page) {
  return `/og/${locale}/${page}`;
}

export function buildMetadata(t: Dictionary, page: Page = "home"): Metadata {
  const path = pagePath(t.locale, page);
  const { title, description } = pageMeta(t, page);
  const ogImage = { url: ogImagePath(t.locale, page), width: 1200, height: 630, alt: title, type: "image/png" };
  const alternateLocale = Object.values(LOCALE_META)
    .map((m) => m.ogLocale)
    .filter((og) => og !== t.meta.ogLocale);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    applicationName: SITE_NAME,
    keywords: KEYWORDS[t.locale][page],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "technology",
    formatDetection: { telephone: false, email: false, address: false },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
        { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      ],
      apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    },
    alternates: {
      canonical: path,
      languages: alternateLanguages(page),
    },
    openGraph: {
      type: "website",
      url: path,
      locale: t.meta.ogLocale,
      alternateLocale,
      title,
      description,
      siteName: SITE_NAME,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

function structuredData(t: Dictionary, page: Page) {
  const pageUrl = absoluteUrl(pagePath(t.locale, page));
  const homeUrl = absoluteUrl(pagePath(t.locale, "home"));
  const orgId = `${SITE_URL}/#organization`;
  const siteId = `${SITE_URL}/#website`;
  const { title, description } = pageMeta(t, page);
  const phone = CONTACT.phoneDisplay.replace(/\s/g, "");

  const offers = (["web", "software"] as const).flatMap((track) =>
    t.tracks[track].offer.items.map((item) => ({
      "@type": "Offer",
      ...(track === "web" && item === t.tracks.web.offer.items[0]
        ? { priceSpecification: { "@type": "PriceSpecification", minPrice: 120, priceCurrency: "EUR" } }
        : {}),
      itemOffered: { "@type": "Service", name: item.title, description: item.description, provider: { "@id": orgId } },
    })),
  );

  const graph: Record<string, unknown>[] = [
    {
      "@type": "ProfessionalService",
      "@id": orgId,
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 },
      image: `${SITE_URL}${ogImagePath(t.locale, "home")}`,
      description: t.meta.description,
      slogan: t.choose.heading,
      foundingDate: "2024",
      email: CONTACT.email,
      telephone: phone,
      priceRange: "€€",
      address: { "@type": "PostalAddress", addressLocality: "Sofia", addressCountry: "BG" },
      areaServed: ["Bulgaria", "United Kingdom", "Netherlands", "Turkey", "Germany", "Spain"].map((name) => ({
        "@type": "Country",
        name,
      })),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT.email,
        telephone: phone,
        availableLanguage: ["English", "Bulgarian", "Dutch", "German", "Spanish"],
      },
      knowsAbout: ["Web Development", "Web Design", "E-commerce", "Digital Marketing", "SEO", "Custom Software", "AI Automation", "SaaS", "Cybersecurity"],
      founder: { "@type": "Person", name: "Angel Valkov", jobTitle: "CEO" },
      employee: t.team.members.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role })),
      sameAs: [CONTACT.linkedin, CONTACT.facebook],
      hasOfferCatalog: { "@type": "OfferCatalog", name: SITE_NAME, itemListElement: offers },
    },
    {
      "@type": "WebSite",
      "@id": siteId,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": orgId },
      inLanguage: Object.values(HREFLANG),
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      inLanguage: HREFLANG[t.locale],
      isPartOf: { "@id": siteId },
      about: { "@id": orgId },
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}${ogImagePath(t.locale, page)}` },
      ...(page === "home"
        ? {}
        : {
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: homeUrl },
                { "@type": "ListItem", position: 2, name: t.tracks[TRACK[page]].label, item: pageUrl },
              ],
            },
          }),
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      inLanguage: HREFLANG[t.locale],
      mainEntity: t.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  if (page !== "home") {
    const track = TRACK[page];
    const projects =
      track === "web"
        ? [...t.work.webFeatured.map((p) => ({ name: p.name, url: p.url })), ...t.work.more]
        : t.work.featured.map((p) => ({ name: p.name, url: p.url }));
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#work`,
      name: t.tracks[track].work.title,
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "CreativeWork", name: p.name, url: p.url, creator: { "@id": orgId } },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function JsonLd({ t, page }: { t: Dictionary; page: Page }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(t, page)).replace(/</g, "\\u003c") }}
    />
  );
}
