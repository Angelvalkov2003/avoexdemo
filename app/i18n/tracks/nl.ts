import { LOGOS, SITE_URLS } from "../assets";
import type { ChooseSection, FeaturedProject, MoreProject, Track } from "../types";

export const choose: ChooseSection = {
  heading: "Avoex bouwt websites, marketingcampagnes en maatwerksoftware",
  question: "Waar ben je naar op zoek?",
  web: {
    title: "Een website en marketingcampagne",
    description: "Bedrijfswebsites, webshops, SEO en advertentiecampagnes die klanten opleveren.",
    price: "Vanaf € 120",
    cta: "Websites en marketing",
    points: ["Websites en webshops", "Google- en Meta-campagnes", "SEO en merkidentiteit"],
  },
  software: {
    title: "Software of een automatiseringssysteem",
    description: "Maatwerkplatforms, interne systemen en AI-automatisering die je team elke week uren besparen.",
    price: "Vaste offerte binnen 48 uur",
    cta: "Software en automatisering",
    points: ["Maatwerksoftware en SaaS", "AI-automatisering", "Integraties en beveiliging"],
  },
};

export const tracks: { web: Track; software: Track } = {
  web: {
    label: "Websites",
    meta: {
      title: "Websites en webshops vanaf € 120, marketingcampagnes | Avoex",
      description:
        "Snelle websites vanaf € 120, webshops, SEO en Google- en Meta-campagnes. Bekijk onze live projecten en ontvang binnen 48 uur een vaste offerte.",
    },
    hero: {
      title: "Websites en campagnes die je klanten opleveren.",
      subtitle:
        "Van een bedrijfssite van één pagina tot een complete webshop met betalingen en verzending — ontworpen, gebouwd en gepromoot door één senior team.",
      priceLabel: "Websites vanaf",
      price: "€ 120",
      priceNote: "De eindprijs hangt af van pagina's en functies. Je ontvangt binnen 48 uur een vaste offerte.",
      primary: "Vraag een offerte aan",
      secondary: "Bekijk onze websites",
    },
    offer: {
      nav: "Wat we bieden",
      title: "Wat we bieden",
      subtitle: "Alles wat een bedrijf nodig heeft om online gevonden te worden en te verkopen — op één plek.",
      items: [
        {
          title: "Websites",
          description: "Snelle, mobile-first sites die makkelijk bij te werken zijn en goed scoren in Google.",
          bullets: ["Bedrijfssites en landingspagina's", "Meertalige content", "Eenvoudig bewerken", "Domein en hosting"],
        },
        {
          title: "Webshops",
          description: "Webshops die betalingen ontvangen en verzenden — met een beheerpaneel dat prettig werkt.",
          bullets: ["Betalen met kaart via Stripe", "Verzending per koerier en pakketautomaat", "Bestellingen en voorraad", "Kortingscodes en cadeauboxen"],
        },
        {
          title: "Marketingcampagnes",
          description: "Betaalde campagnes en content die bezoekers omzetten in aanvragen en verkopen.",
          bullets: ["Google Ads en Meta Ads", "Social media-content", "Campagnepagina's", "Conversietracking"],
        },
        {
          title: "SEO en vindbaarheid",
          description: "Technische SEO vanaf dag één, zodat mensen je vinden in Google en in AI-zoekmachines.",
          bullets: ["Snelheid en Core Web Vitals", "Google Bedrijfsprofiel", "Gestructureerde data", "Search Console en Analytics"],
        },
        {
          title: "Merkidentiteit",
          description: "Een herkenbare uitstraling op je website, socials en drukwerk.",
          bullets: ["Logo en kleuren", "Typografie", "Merkrichtlijnen", "Social media-templates"],
        },
        {
          title: "Onderhoud en support",
          description: "We blijven na de lancering: updates, back-ups en de kleine wijzigingen die je nodig hebt.",
          bullets: ["Updates en back-ups", "Beveiligingsmonitoring", "Contentwijzigingen", "Snelle reactie"],
        },
      ],
    },
    work: {
      title: "Websites die we hebben gelanceerd",
      subtitle: "Webshops, boekingssites en bedrijfswebsites die live zijn en voor onze klanten werken.",
    },
    contactService: "website",
  },
  software: {
    label: "Software",
    meta: {
      title: "Maatwerksoftware, SaaS en AI-automatisering | Avoex",
      description:
        "Maatwerkplatforms, interne beheersystemen, AI-automatisering en integraties — gebouwd door een senior team. Vaste offerte binnen 48 uur.",
    },
    hero: {
      title: "Software en automatisering die het werk voor je doen.",
      subtitle:
        "Leerplatforms, beheersystemen, SaaS en AI-pipelines — van de eerste workshop tot productie en daarna.",
      priceLabel: "Vaste offerte binnen",
      price: "48 uur",
      priceNote: "Eerst een gratis gesprek van 30 minuten. Daarna een duidelijke scope, planning en prijs voordat er code wordt geschreven.",
      primary: "Plan een gratis gesprek",
      secondary: "Bekijk onze systemen",
    },
    offer: {
      nav: "Wat we bieden",
      title: "Wat we bieden",
      subtitle: "Systemen die je processen draaien, je tools verbinden en repetitief werk automatiseren.",
      items: [
        {
          title: "Maatwerksoftware",
          description: "Interne systemen gebouwd rond hoe jouw bedrijf echt werkt.",
          bullets: ["Beheersystemen en CRM", "Beheerpanelen en dashboards", "Rollen en rechten", "Auditlogs"],
        },
        {
          title: "AI-automatisering",
          description: "Pipelines die schrijven, sorteren en publiceren — met menselijke controle waar het telt.",
          bullets: ["Content genereren en publiceren", "Documentverwerking", "AI-assistenten en chatbots", "Workflowautomatisering"],
        },
        {
          title: "SaaS en platforms",
          description: "Producten waar je klanten op inloggen en voor betalen.",
          bullets: ["E-learningplatforms", "Abonnementen en credits", "Meertalig", "Schaalbare architectuur"],
        },
        {
          title: "Integraties en API's",
          description: "Je tools praten met elkaar, zonder kopiëren en plakken.",
          bullets: ["Betalingen en facturatie", "Koeriers en logistiek", "E-mail, sms en WhatsApp", "Zoom, CRM en ERP"],
        },
        {
          title: "Data en analytics",
          description: "Cijfers waarop je kunt vertrouwen, in realtime.",
          bullets: ["Realtime dashboards", "Rapporten en exports", "Datapipelines", "AI-inzichten"],
        },
        {
          title: "Beveiliging en infrastructuur",
          description: "Systemen die online blijven, snel zijn en data veilig houden.",
          bullets: ["Cybersecurity en AVG", "Cloudhosting en DevOps", "Monitoring en back-ups", "Performance-tuning"],
        },
      ],
    },
    work: {
      title: "Systemen die we hebben gebouwd",
      subtitle: "Van een schermacademie tot een van de grootste nieuwsredacties van Turkije — platforms en automatisering in productie.",
    },
    contactService: "software",
  },
};

export const fie: FeaturedProject = {
  id: "fie",
  name: "FIE Fencing Academy",
  location: "Internationaal",
  category: "E-learningplatform · LMS",
  summary: "Een online academie voor FIE-scheidsrechters in het schermen, met cursussen voor medische teams, tv-commentatoren en marketing op komst.",
  description:
    "We bouwden het hele platform: cursussen per discipline, wapen en niveau, videolessen met echte voortgangsregistratie, live Zoom-sessies met aanwezigheidscodes, toetsen die op de server worden beoordeeld, een creditsysteem en een beheerpaneel met volledig auditlog — in het Engels, Frans en Spaans.",
  highlights: [
    "Cursussen per discipline, wapen en niveau",
    "Videolessen met voortgangsregistratie",
    "Live sessies, aanwezigheidscodes en toetsen",
    "Credits, rollen en volledig auditlog",
  ],
  tags: ["Next.js", "LMS", "PostgreSQL", "Beveiliging", "EN / FR / ES"],
  url: SITE_URLS.fie,
  urlLabel: "fie-academy-deploy.vercel.app",
  linkKind: "site",
  logo: LOGOS.fie,
};

export const brushPastWeb: FeaturedProject = {
  id: "brushPastWeb",
  name: "Brush Past",
  location: "Londen, VK",
  category: "Webshop · Donaties · Blog",
  status: "Afgerond · Live",
  summary: "De complete website van een Londense sociale onderneming die mensen geraakt door dakloosheid en verslaving helpt creativiteit om te zetten in kunst en inkomen.",
  description:
    "Een webshop voor cadeauboxen, draagbare kunst en prints met kaartbetaling, een donatiecampagne waarin bezoekers een kunstenaar sponsoren, een journal (blog), een verhaalpagina voor elke kunstenaar, workshoppagina's en alle juridische pagina's — beheerd vanuit een eigen beheerpaneel.",
  highlights: [
    "Webshop met Stripe-checkout",
    "Donatiecampagne: sponsor een kunstenaar",
    "Journal (blog) en kunstenaarsverhalen",
    "Workshops, juridische pagina's en beheerpaneel",
  ],
  tags: ["Next.js", "E-commerce", "Stripe", "Donaties", "Blog"],
  url: SITE_URLS.brushPast,
  urlLabel: "brushpast.org",
  linkKind: "site",
  logo: LOGOS.brushPast,
};

export const culte: MoreProject = {
  name: "Culte",
  url: SITE_URLS.culte,
  category: "Trimsalon · Webshop",
  description: "Site voor een trimsalon met online boeken en aanbetaling, plus een webshop voor dierenverzorging met bezorging en pakketautomaat.",
};

export const avtoplatformi: MoreProject = {
  name: "STZ Avtoplatformi",
  url: SITE_URLS.avtoplatformi,
  category: "Verhuur",
  description: "Verhuur van autoambulance-aanhangers met prijstabellen, reserveringsaanvragen en een beheerpaneel.",
};

export const havi: MoreProject = {
  name: "Havi 24",
  url: SITE_URLS.havi,
  category: "Machineservice · Plovdiv",
  description: "Mobiele reparatie en diagnose van graafmachines en wegenbouwmachines, met reparatievoorbeelden en een onderdelenformulier.",
};

export const faqPrice =
  "Dat hangt af van de scope. Websites beginnen vanaf € 120, webshops en campagnes worden geprijsd op functies, en maatwerksoftware of AI-automatisering na een kort kennismakingsgesprek. Je krijgt altijd een vaste offerte voordat we beginnen.";
