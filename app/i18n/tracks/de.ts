import { LOGOS, SITE_URLS } from "../assets";
import type { ChooseSection, FeaturedProject, MoreProject, Track } from "../types";

export const choose: ChooseSection = {
  heading: "Avoex entwickelt Websites, Marketingkampagnen und Individualsoftware",
  question: "Was brauchen Sie?",
  web: {
    title: "Eine Website und Marketingkampagne",
    description: "Unternehmenswebsites, Onlineshops, SEO und Werbekampagnen, die Ihnen Kunden bringen.",
    price: "Ab 120 €",
    cta: "Websites und Marketing",
    points: ["Websites und Onlineshops", "Google- und Meta-Kampagnen", "SEO und Markenidentität"],
  },
  software: {
    title: "Software oder ein Automatisierungssystem",
    description: "Individuelle Plattformen, interne Systeme und KI-Automatisierungen, die Ihrem Team jede Woche Stunden sparen.",
    price: "Festes Angebot innerhalb von 48 Stunden",
    cta: "Software und Automatisierung",
    points: ["Individualsoftware und SaaS", "KI-Automatisierung", "Integrationen und Sicherheit"],
  },
};

export const tracks: { web: Track; software: Track } = {
  web: {
    label: "Websites",
    meta: {
      title: "Websites und Onlineshops ab 120 €, Marketingkampagnen | Avoex",
      description:
        "Schnelle Websites ab 120 €, Onlineshops, SEO sowie Google- und Meta-Kampagnen. Sehen Sie unsere Live-Projekte und erhalten Sie in 48 Stunden ein Festpreisangebot.",
    },
    hero: {
      title: "Websites und Kampagnen, die Ihnen Kunden bringen.",
      subtitle:
        "Von der einseitigen Unternehmensseite bis zum kompletten Onlineshop mit Zahlung und Versand — gestaltet, entwickelt und beworben von einem erfahrenen Team.",
      priceLabel: "Websites ab",
      price: "120 €",
      priceNote: "Der Endpreis hängt von Seiten und Funktionen ab. Sie erhalten innerhalb von 48 Stunden ein Festpreisangebot.",
      primary: "Angebot anfordern",
      secondary: "Unsere Websites ansehen",
    },
    offer: {
      nav: "Unser Angebot",
      title: "Unser Angebot",
      subtitle: "Alles, was ein Unternehmen braucht, um online gefunden zu werden und zu verkaufen — aus einer Hand.",
      items: [
        {
          title: "Websites",
          description: "Schnelle, mobil optimierte Seiten, die sich leicht pflegen lassen und gut ranken.",
          bullets: ["Unternehmensseiten und Landingpages", "Mehrsprachige Inhalte", "Einfache Bearbeitung", "Domain und Hosting"],
        },
        {
          title: "Onlineshops",
          description: "Shops, die Zahlungen annehmen und versenden — mit einem Adminbereich, der Freude macht.",
          bullets: ["Kartenzahlung mit Stripe", "Versand per Kurier und Paketstation", "Bestellungen und Lager", "Gutscheincodes und Geschenkboxen"],
        },
        {
          title: "Marketingkampagnen",
          description: "Bezahlte Kampagnen und Inhalte, die Besucher in Anfragen und Verkäufe verwandeln.",
          bullets: ["Google Ads und Meta Ads", "Social-Media-Inhalte", "Kampagnenseiten", "Conversion-Tracking"],
        },
        {
          title: "SEO und Sichtbarkeit",
          description: "Technisches SEO ab dem ersten Tag, damit man Sie bei Google und in der KI-Suche findet.",
          bullets: ["Geschwindigkeit und Core Web Vitals", "Google-Unternehmensprofil", "Strukturierte Daten", "Search Console und Analytics"],
        },
        {
          title: "Markenidentität",
          description: "Ein wiedererkennbarer Auftritt auf Website, Social Media und im Druck.",
          bullets: ["Logo und Farben", "Typografie", "Markenrichtlinien", "Social-Media-Vorlagen"],
        },
        {
          title: "Wartung und Support",
          description: "Wir bleiben nach dem Launch: Updates, Backups und die kleinen Änderungen, die Sie brauchen.",
          bullets: ["Updates und Backups", "Sicherheitsüberwachung", "Inhaltsänderungen", "Schnelle Reaktion"],
        },
      ],
    },
    work: {
      title: "Websites, die wir gelauncht haben",
      subtitle: "Onlineshops, Buchungsseiten und Unternehmenswebsites, die live sind und für unsere Kunden arbeiten.",
    },
    contactService: "website",
  },
  software: {
    label: "Software",
    meta: {
      title: "Individualsoftware, SaaS und KI-Automatisierung | Avoex",
      description:
        "Individuelle Plattformen, interne Verwaltungssysteme, KI-Automatisierungen und Integrationen — von einem erfahrenen Team. Festes Angebot in 48 Stunden.",
    },
    hero: {
      title: "Software und Automatisierungen, die die Arbeit für Sie erledigen.",
      subtitle:
        "Lernplattformen, Verwaltungssysteme, SaaS und KI-Pipelines — vom ersten Workshop bis zum Betrieb und darüber hinaus.",
      priceLabel: "Festes Angebot in",
      price: "48 Std.",
      priceNote: "Zuerst ein kostenloses 30-Minuten-Gespräch. Dann klarer Umfang, Zeitplan und Preis, bevor eine Zeile Code entsteht.",
      primary: "Kostenloses Gespräch buchen",
      secondary: "Unsere Systeme ansehen",
    },
    offer: {
      nav: "Unser Angebot",
      title: "Unser Angebot",
      subtitle: "Systeme, die Ihre Abläufe steuern, Ihre Tools verbinden und wiederkehrende Arbeit automatisieren.",
      items: [
        {
          title: "Individualsoftware",
          description: "Interne Systeme, gebaut rund um die Art, wie Ihr Unternehmen wirklich arbeitet.",
          bullets: ["Verwaltungssysteme und CRM", "Adminbereiche und Dashboards", "Rollen und Rechte", "Audit-Logs"],
        },
        {
          title: "KI-Automatisierung",
          description: "Pipelines, die schreiben, sortieren und veröffentlichen — mit menschlicher Prüfung, wo es zählt.",
          bullets: ["Inhalte erstellen und veröffentlichen", "Dokumentenverarbeitung", "KI-Assistenten und Chatbots", "Workflow-Automatisierung"],
        },
        {
          title: "SaaS und Plattformen",
          description: "Produkte, in die sich Ihre Kunden einloggen und für die sie bezahlen.",
          bullets: ["E-Learning-Plattformen", "Abos und Credits", "Mehrsprachigkeit", "Skalierbare Architektur"],
        },
        {
          title: "Integrationen und APIs",
          description: "Ihre Tools sprechen miteinander — ohne Copy-and-paste.",
          bullets: ["Zahlungen und Rechnungen", "Kuriere und Logistik", "E-Mail, SMS und WhatsApp", "Zoom, CRM und ERP"],
        },
        {
          title: "Daten und Analysen",
          description: "Zahlen, denen Sie vertrauen können, in Echtzeit.",
          bullets: ["Echtzeit-Dashboards", "Berichte und Exporte", "Datenpipelines", "KI-Erkenntnisse"],
        },
        {
          title: "Sicherheit und Infrastruktur",
          description: "Systeme, die erreichbar bleiben, schnell sind und Daten schützen.",
          bullets: ["Cybersicherheit und DSGVO", "Cloud-Hosting und DevOps", "Monitoring und Backups", "Performance-Tuning"],
        },
      ],
    },
    work: {
      title: "Systeme, die wir gebaut haben",
      subtitle: "Von einer Fechtakademie bis zu einer der größten Nachrichtenredaktionen der Türkei — Plattformen und Automatisierungen im Betrieb.",
    },
    contactService: "software",
  },
};

export const fie: FeaturedProject = {
  id: "fie",
  name: "FIE Fencing Academy",
  location: "International",
  category: "E-Learning-Plattform · LMS",
  summary: "Eine Online-Akademie für FIE-Fechtkampfrichter, mit Kursen für medizinische Teams, TV-Kommentatoren und Marketing in Vorbereitung.",
  description:
    "Wir haben die gesamte Plattform gebaut: Kurse nach Disziplin, Waffe und Stufe, Videolektionen mit echter Fortschrittsverfolgung, Live-Zoom-Sitzungen mit Anwesenheitscodes, serverseitig bewertete Tests, ein Credit-System und einen Adminbereich mit vollständigem Audit-Log — auf Englisch, Französisch und Spanisch.",
  highlights: [
    "Kurse nach Disziplin, Waffe und Stufe",
    "Videolektionen mit Fortschrittsverfolgung",
    "Live-Sitzungen, Anwesenheitscodes und Tests",
    "Credits, Rollen und vollständiges Audit-Log",
  ],
  tags: ["Next.js", "LMS", "PostgreSQL", "Sicherheit", "EN / FR / ES"],
  url: SITE_URLS.fie,
  urlLabel: "fie-academy-deploy.vercel.app",
  linkKind: "site",
  logo: LOGOS.fie,
};

export const brushPastWeb: FeaturedProject = {
  id: "brushPastWeb",
  name: "Brush Past",
  location: "London, UK",
  category: "Onlineshop · Spenden · Blog",
  status: "Abgeschlossen · Live",
  summary: "Die komplette Website eines Londoner Sozialunternehmens, das Menschen nach Obdachlosigkeit und Sucht hilft, Kreativität in Kunst und Einkommen zu verwandeln.",
  description:
    "Ein Onlineshop für Geschenkboxen, tragbare Kunst und Drucke mit Kartenzahlung, eine Spendenkampagne, bei der Besucher einen Künstler unterstützen, ein Journal (Blog), eine Geschichte zu jedem Künstler, Workshop-Seiten und alle rechtlichen Seiten — verwaltet über einen eigenen Adminbereich.",
  highlights: [
    "Onlineshop mit Stripe-Checkout",
    "Spendenkampagne: Künstler unterstützen",
    "Journal (Blog) und Künstlergeschichten",
    "Workshops, Rechtsseiten und Adminbereich",
  ],
  tags: ["Next.js", "E-Commerce", "Stripe", "Spenden", "Blog"],
  url: SITE_URLS.brushPast,
  urlLabel: "brushpast.org",
  linkKind: "site",
  logo: LOGOS.brushPast,
};

export const culte: MoreProject = {
  name: "Culte",
  url: SITE_URLS.culte,
  category: "Hundesalon · Onlineshop",
  description: "Website für einen Hundesalon mit Online-Terminbuchung und Anzahlung, plus Shop für Tierpflege mit Kurier- und Paketstationsversand.",
};

export const avtoplatformi: MoreProject = {
  name: "STZ Avtoplatformi",
  url: SITE_URLS.avtoplatformi,
  category: "Vermietung",
  description: "Vermietung von Autotransportanhängern mit Preistabellen, Reservierungsanfragen und Adminbereich.",
};

export const havi: MoreProject = {
  name: "Havi 24",
  url: SITE_URLS.havi,
  category: "Maschinenservice · Plowdiw",
  description: "Mobile Reparatur und Diagnose von Baggern und Straßenbaumaschinen, mit Reparaturbeispielen und Ersatzteilformular.",
};

export const faqPrice =
  "Das hängt vom Umfang ab. Websites beginnen ab 120 €, Onlineshops und Kampagnen werden nach Funktionen kalkuliert, Individualsoftware und KI-Automatisierungen nach einem kurzen Erstgespräch. Sie erhalten immer ein Festpreisangebot, bevor wir starten.";
