import { LOGOS, SITE_URLS } from "../assets";
import type { ChooseSection, FeaturedProject, MoreProject, Track } from "../types";

export const choose: ChooseSection = {
  heading: "Avoex builds websites, marketing campaigns and custom software",
  question: "What do you need?",
  web: {
    title: "A website & marketing campaign",
    description: "Business websites, online stores, SEO and ad campaigns that bring you customers.",
    price: "From €120",
    cta: "Websites & marketing",
    points: ["Websites and online stores", "Google & Meta campaigns", "SEO and brand identity"],
  },
  software: {
    title: "Software or an automation system",
    description: "Custom platforms, internal systems and AI automations that save your team hours every week.",
    price: "Fixed proposal within 48 hours",
    cta: "Software & automation",
    points: ["Custom software and SaaS", "AI automations", "Integrations and security"],
  },
};

export const tracks: { web: Track; software: Track } = {
  web: {
    label: "Websites",
    meta: {
      title: "Websites & Online Stores from €120, Marketing Campaigns | Avoex",
      description:
        "Fast websites from €120, online stores, SEO and Google & Meta campaigns. See our live projects and get a fixed proposal within 48 hours.",
    },
    hero: {
      title: "Websites and campaigns that bring you customers.",
      subtitle:
        "From a one-page business site to a full online store with payments and delivery — designed, built and promoted by one senior team.",
      priceLabel: "Websites from",
      price: "€120",
      priceNote: "The final price depends on pages and features. You get a fixed proposal within 48 hours.",
      primary: "Get a proposal",
      secondary: "See our websites",
    },
    offer: {
      nav: "What we offer",
      title: "What we offer",
      subtitle: "Everything a business needs to be found online and to sell — in one place.",
      items: [
        {
          title: "Websites",
          description: "Fast, mobile-first sites that are easy to update and built to rank.",
          bullets: ["Business sites and landing pages", "Multilingual content", "Easy editing", "Domain and hosting setup"],
        },
        {
          title: "Online stores",
          description: "Stores that take payments and ship — with an admin panel you'll actually like.",
          bullets: ["Card payments with Stripe", "Courier and locker delivery", "Orders and stock management", "Promo codes and gift boxes"],
        },
        {
          title: "Marketing campaigns",
          description: "Paid campaigns and content that turn visitors into enquiries and sales.",
          bullets: ["Google Ads and Meta Ads", "Social media content", "Campaign landing pages", "Conversion tracking"],
        },
        {
          title: "SEO and visibility",
          description: "Technical SEO from day one, so people find you on Google and in AI search.",
          bullets: ["Speed and Core Web Vitals", "Google Business Profile", "Structured data", "Search Console and Analytics"],
        },
        {
          title: "Brand identity",
          description: "A recognisable look across your website, socials and print.",
          bullets: ["Logo and colours", "Typography", "Brand guidelines", "Social media templates"],
        },
        {
          title: "Care and support",
          description: "We stay after launch: updates, backups and the small changes you need.",
          bullets: ["Updates and backups", "Security monitoring", "Content edits", "Fast response"],
        },
      ],
    },
    work: {
      title: "Websites we've launched",
      subtitle: "Online stores, booking sites and business websites that are live and working for our clients.",
    },
    contactService: "website",
  },
  software: {
    label: "Software",
    meta: {
      title: "Custom Software, SaaS & AI Automation Systems | Avoex",
      description:
        "Custom platforms, internal management systems, AI automations and integrations — built by a senior team. Fixed proposal within 48 hours.",
    },
    hero: {
      title: "Software and automations that do the work for you.",
      subtitle:
        "Learning platforms, management systems, SaaS and AI pipelines — from the first workshop to production and beyond.",
      priceLabel: "Fixed proposal in",
      price: "48 h",
      priceNote: "Free 30-minute call first. Then a clear scope, timeline and price before any code is written.",
      primary: "Book a free call",
      secondary: "See our systems",
    },
    offer: {
      nav: "What we offer",
      title: "What we offer",
      subtitle: "Systems that run your operations, connect your tools and automate repetitive work.",
      items: [
        {
          title: "Custom software",
          description: "Internal systems built around how your business actually works.",
          bullets: ["Management systems and CRM", "Admin panels and dashboards", "Roles and permissions", "Audit logs"],
        },
        {
          title: "AI automations",
          description: "Pipelines that write, sort and publish — with human review where it matters.",
          bullets: ["Content generation and publishing", "Document processing", "AI assistants and chatbots", "Workflow automation"],
        },
        {
          title: "SaaS and platforms",
          description: "Products your customers log into and pay for.",
          bullets: ["E-learning platforms", "Subscriptions and credits", "Multi-language", "Scalable architecture"],
        },
        {
          title: "Integrations and APIs",
          description: "Your tools talking to each other, without copy-paste.",
          bullets: ["Payments and invoicing", "Couriers and logistics", "Email, SMS and WhatsApp", "Zoom, CRM and ERP"],
        },
        {
          title: "Data and analytics",
          description: "Numbers you can trust, in real time.",
          bullets: ["Real-time dashboards", "Reports and exports", "Data pipelines", "AI insights"],
        },
        {
          title: "Security and infrastructure",
          description: "Systems that stay up, stay fast and keep data safe.",
          bullets: ["Cybersecurity and GDPR", "Cloud hosting and DevOps", "Monitoring and backups", "Performance tuning"],
        },
      ],
    },
    work: {
      title: "Systems we've built",
      subtitle: "From a fencing academy to one of Turkey's biggest newsrooms — platforms and automations running in production.",
    },
    contactService: "software",
  },
};

export const fie: FeaturedProject = {
  id: "fie",
  name: "FIE Fencing Academy",
  location: "International",
  category: "E-learning platform · LMS",
  summary: "An online academy for FIE fencing referees, with medical, TV commentary and marketing courses on the way.",
  description:
    "We built the whole platform: courses by discipline, weapon and level, video lessons with real progress tracking, live Zoom sessions with attendance codes, tests graded on the server, a credits system and an admin panel with a full audit log — in English, French and Spanish.",
  highlights: [
    "Courses by discipline, weapon and level",
    "Video lessons with progress tracking",
    "Live sessions, attendance codes and tests",
    "Credits, roles and a full audit log",
  ],
  tags: ["Next.js", "LMS", "PostgreSQL", "Auth & security", "EN / FR / ES"],
  url: SITE_URLS.fie,
  urlLabel: "fie-academy-deploy.vercel.app",
  linkKind: "site",
  logo: LOGOS.fie,
};

export const brushPastWeb: FeaturedProject = {
  id: "brushPastWeb",
  name: "Brush Past",
  location: "London, UK",
  category: "Online store · Donations · Blog",
  status: "Completed · Live",
  summary: "The full website of a London social enterprise that helps people affected by homelessness and addiction turn creativity into art and income.",
  description:
    "An online store for gift boxes, wearable art and prints with card checkout, a donation campaign where visitors sponsor an artist, a journal (blog), a story page for every artist, workshop pages and all legal pages — managed from a custom admin panel.",
  highlights: [
    "Online store with Stripe checkout",
    "Donation campaign: sponsor an artist",
    "Journal (blog) and artist stories",
    "Workshops, legal pages and admin panel",
  ],
  tags: ["Next.js", "E-commerce", "Stripe", "Donations", "Blog"],
  url: SITE_URLS.brushPast,
  urlLabel: "brushpast.org",
  linkKind: "site",
  logo: LOGOS.brushPast,
};

export const culte: MoreProject = {
  name: "Culte",
  url: SITE_URLS.culte,
  category: "Pet grooming · Online store",
  description: "Grooming salon site with online booking and deposits, plus a pet cosmetics store with courier and locker delivery.",
};

export const avtoplatformi: MoreProject = {
  name: "STZ Avtoplatformi",
  url: SITE_URLS.avtoplatformi,
  category: "Rentals",
  description: "Car transporter trailer rental with price tables, booking requests and an admin panel.",
};

export const havi: MoreProject = {
  name: "Havi 24",
  url: SITE_URLS.havi,
  category: "Machinery service · Plovdiv",
  description: "Mobile repair and diagnostics for excavators and road machinery, with repair case studies and a parts request form.",
};

export const faqPrice =
  "It depends on scope. Websites start from €120, online stores and campaigns are priced by features, and custom software or AI automations are priced after a short discovery call. You always get a fixed proposal before we start.";
