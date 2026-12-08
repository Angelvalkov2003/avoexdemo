export interface ProjectLogo {
  src: string;
  background: string;
  width: number;
  height: number;
}

export const SITE_URLS = {
  brushPast: "https://brushpast.org/",
  askemo: "https://askemo.nl/",
  punto: "https://12punto.com.tr/",
  tdr: "https://tdrbg.net/",
  axiom: "https://github.com/Milenchev/axiom-design-system",
  paperok: "https://www.paperok.bg/",
  newChance: "https://www.newchance96.com/",
  nova: "https://novaartspace.bg/",
  arthouse: "https://www.arthouse94.com/",
  oneOverFifty: "https://oneoverfifty.vercel.app/",
  mood: "https://mood-shisha-bar.vercel.app/bg",
  greenYard: "https://bg-green-yard.vercel.app/en",
  riolit: "https://www.riolit.bg/",
  pureSpace: "https://purespace.website/",
  fie: "https://fie-academy-deploy.vercel.app/en",
  culte: "https://culte.eu/",
  avtoplatformi: "https://avtoplatformi.bg/",
  havi: "https://havi24ltd.com/",
};

export const LOGOS: Record<string, ProjectLogo> = {
  brushPast: { src: "/logos/brushpast-trimmed.png", background: "#cba678", width: 251, height: 102 },
  askemo: { src: "/logos/askemo.webp", background: "#ffffff", width: 600, height: 315 },
  punto: { src: "/logos/12punto-trimmed.png", background: "#272727", width: 400, height: 112 },
  tdr: { src: "/logos/tdr-trimmed.png", background: "#ffffff", width: 325, height: 300 },
  axiom: { src: "/logos/axiom-trimmed.png", background: "#ffffff", width: 186, height: 152 },
  fie: { src: "/logos/fie-academy.png", background: "#13233f", width: 520, height: 151 },
};

export const PHOTOS = {
  angel: "/people/angel.png",
  milenchev: "/people/GeorgiMilenchev.png",
  kerkelov: "/people/Georgikerkelov.jpg",
  stiliyan: "/people/stiliyanStefanov.png",
};
