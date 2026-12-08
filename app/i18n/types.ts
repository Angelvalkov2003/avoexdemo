import type { ProjectLogo } from "./assets";
import type { Locale } from "./locales";

export type TrackId = "web" | "software";

export interface MoreProject {
  name: string;
  url: string;
  category: string;
  description: string;
}

export interface ChoiceSide {
  title: string;
  description: string;
  /** Short line under the title, e.g. the starting price. */
  price: string;
  cta: string;
  points: string[];
}

export interface ChooseSection {
  /** Page h1: what Avoex does, in one line (good for SEO). */
  heading: string;
  question: string;
  web: ChoiceSide;
  software: ChoiceSide;
}

export interface Track {
  /** Short name for menus and the track switch, e.g. "Websites". */
  label: string;
  meta: { title: string; description: string };
  hero: {
    title: string;
    subtitle: string;
    priceLabel: string;
    price: string;
    priceNote: string;
    primary: string;
    secondary: string;
  };
  offer: {
    nav: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string; bullets: string[] }[];
  };
  work: { title: string; subtitle: string };
  /** Contact form service value to preselect on this track. */
  contactService: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  location: string;
  category: string;
  summary: string;
  description: string;
  highlights: string[];
  tags: string[];
  url: string;
  urlLabel: string;
  linkKind: "site" | "code";
  logo: ProjectLogo;
  status?: string;
}

export interface Dictionary {
  locale: Locale;
  meta: { title: string; description: string; ogLocale: string };
  nav: {
    services: string;
    work: string;
    team: string;
    process: string;
    faq: string;
    cta: string;
    switchLabel: string;
    switchHref: string;
    switchAria: string;
    menu: string;
    close: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    primary: string;
    secondary: string;
    stats: { value: string; label: string }[];
  };
  clients: { label: string };
  choose: ChooseSection;
  tracks: { web: Track; software: Track };
  work: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visitSite: string;
    viewCode: string;
    featured: FeaturedProject[];
    webFeatured: FeaturedProject[];
    moreTitle: string;
    moreSubtitle: string;
    more: MoreProject[];
  };
  why: {
    eyebrow: string;
    title: string;
    items: { title: string; description: string }[];
  };
  team: {
    eyebrow: string;
    title: string;
    subtitle: string;
    experienceLabel: string;
    members: {
      name: string;
      role: string;
      photo: string;
      experience: string;
      education: string[];
      bio: string;
      skills: string[];
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { title: string; description: string; meta: string }[];
    guarantees: string[];
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    responseNote: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      service: string;
      services: { value: string; label: string }[];
      budget: string;
      budgetPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
  };
  footer: { tagline: string; founded: string; rights: string; language: string };
}
