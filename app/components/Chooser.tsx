import type { Dictionary } from "../i18n/dictionaries";
import { pagePath } from "../i18n/locales";
import { ArrowRight, Check } from "./icons";
import { PointerGlow } from "./motion";
import PriceBadge, { splitPrice } from "./PriceBadge";
import SplitWords from "./SplitWords";

/** The first screen: two halves, pick a track. */
export default function Chooser({ t }: { t: Dictionary }) {
  const { choose } = t;
  const web = splitPrice(choose.web.price);
  const software = t.tracks.software.hero;

  return (
    <section id="choose" aria-labelledby="choose-question" className="relative bg-ink pt-18">
      {/* The question sits on the seam; difference blending keeps it readable on both halves. */}
      <div className="pointer-events-none absolute inset-x-0 top-18 z-10 px-4 pt-7 text-center text-white mix-blend-difference sm:pt-10 md:pt-12">
        <h1 className="chooser-heading mx-auto max-w-xl text-[0.8rem] font-medium leading-snug opacity-70 sm:text-base">{choose.heading}</h1>
        <p
          id="choose-question"
          className="mt-2 font-display text-[clamp(1.9rem,6.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-balance"
        >
          <SplitWords text={choose.question} delay={0.35} step={0.09} />
        </p>
      </div>

      <div className="flex min-h-[calc(100svh-4.5rem)] flex-row">
        <ChoiceSide
          href={pagePath(t.locale, "websites")}
          side={choose.web}
          tone="light"
          badge={<PriceBadge lead={web.lead} amount={web.amount} />}
          visual={<WebVisual />}
        />
        <ChoiceSide
          href={pagePath(t.locale, "software")}
          side={choose.software}
          tone="dark"
          badge={<PriceBadge lead={software.priceLabel} amount={software.price} tone="calm" />}
          visual={<SoftwareVisual />}
        />
      </div>
    </section>
  );
}

function ChoiceSide({
  href,
  side,
  tone,
  badge,
  visual,
}: {
  badge: React.ReactNode;
  href: string;
  side: Dictionary["choose"]["web"];
  tone: "light" | "dark";
  visual: React.ReactNode;
}) {
  const light = tone === "light";
  return (
    <a
      href={href}
      className={`chooser-side group relative flex min-w-0 flex-1 flex-col overflow-hidden px-3.5 pb-7 pt-44 outline-none transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 sm:pb-10 sm:pt-52 md:pt-40 md:hover:grow-[1.3] md:focus-visible:grow-[1.3] lg:px-14 ${
        light ? "chooser-side--web bg-paper text-ink" : "chooser-side--software bg-ink text-white"
      }`}
    >
      <PointerGlow className={light ? "pointer-glow--light" : "pointer-glow--dark"} />

      <div className="chooser-visual pointer-events-none flex min-h-0 flex-1 items-center justify-center py-2 sm:py-4" aria-hidden="true">
        {visual}
      </div>

      <div className="relative mt-auto max-w-lg">
        {badge}
        <h2 className="chooser-title mt-3 font-display text-[clamp(0.78rem,3.7vw,1rem)] font-medium leading-[1.15] tracking-tight [overflow-wrap:anywhere] sm:mt-5 sm:text-[1.6rem] sm:text-balance md:text-[1.75rem] xl:text-[2.25rem]">
          {side.title}
        </h2>
        <p className={`mt-3 hidden leading-relaxed text-pretty sm:block ${light ? "text-ink/65" : "text-white/60"}`}>
          {side.description}
        </p>
        <ul className={`mt-5 hidden space-y-1.5 text-sm sm:block md:hidden ${light ? "text-ink/75" : "text-white/75"}`}>
          {side.points.map((point) => (
            <li key={point} className="flex items-center gap-2">
              <Check className={`h-4 w-4 flex-shrink-0 ${light ? "text-peri-strong" : "text-peri"}`} />
              {point}
            </li>
          ))}
        </ul>
        <span
          className={`chooser-cta mt-4 inline-flex items-center gap-3 rounded-full p-1.5 font-semibold transition-colors sm:mt-6 sm:py-2 sm:pl-6 sm:pr-2 ${
            light
              ? "bg-ink text-white group-hover:bg-signal"
              : "bg-white text-ink group-hover:bg-peri"
          } group-focus-visible:ring-2 group-focus-visible:ring-peri group-focus-visible:ring-offset-2 ${
            light ? "group-focus-visible:ring-offset-paper" : "group-focus-visible:ring-offset-ink"
          }`}
        >
          <span className="sr-only sm:not-sr-only">{side.cta}</span>
          <span
            className={`chooser-cta-arrow flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1 ${
              light ? "bg-white/15" : "bg-ink/10"
            }`}
          >
            <ArrowRight className="h-4 w-4" />
          </span>
        </span>
      </div>
    </a>
  );
}

/** A small website being assembled: browser frame, page blocks and two ad cards. */
function WebVisual() {
  return (
    <div className="web-visual relative w-full max-w-[320px]">
      <div className="rounded-lg border border-ink/10 bg-white shadow-[0_30px_60px_-35px_rgba(10,13,28,0.45)]">
        <div className="flex items-center gap-1.5 border-b border-ink/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="ml-3 h-3 flex-1 rounded bg-ink/[0.06]" />
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-14 rounded bg-ink/80" />
            <span className="flex gap-2">
              <span className="h-2 w-8 rounded bg-ink/15" />
              <span className="h-2 w-8 rounded bg-ink/15" />
              <span className="h-2 w-8 rounded bg-ink/15" />
            </span>
          </div>
          <div className="web-visual-hero rounded-md bg-ink p-4">
            <span className="block h-3 w-3/4 rounded bg-white/90" />
            <span className="web-visual-type mt-2 block h-3 w-1/2 rounded bg-peri" />
            <span className="web-visual-button mt-4 block h-5 w-20 rounded-full bg-signal" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="web-visual-card rounded-md border border-ink/10 p-2" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="block aspect-square rounded bg-paper" />
                <span className="mt-2 block h-1.5 w-3/4 rounded bg-ink/20" />
                <span className="mt-1 block h-1.5 w-1/3 rounded bg-peri-strong/60" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="web-visual-ad web-visual-ad--a absolute -right-4 top-10 w-36 rounded-lg border border-ink/10 bg-white p-2.5 shadow-lg">
        <span className="block h-1.5 w-10 rounded bg-sky" />
        <span className="mt-2 block h-2 w-full rounded bg-ink/70" />
        <span className="mt-1 block h-2 w-2/3 rounded bg-ink/20" />
      </div>
      <div className="web-visual-ad web-visual-ad--b absolute -left-5 bottom-6 w-32 rounded-lg border border-ink/10 bg-white p-2.5 shadow-lg">
        <span className="block aspect-[16/9] rounded bg-peri/40" />
        <span className="mt-2 block h-2 w-3/4 rounded bg-ink/60" />
      </div>
    </div>
  );
}

/** An automation pipeline: inputs flow through an AI step and review into outputs. */
function SoftwareVisual() {
  const flow = "M70 60 C130 60 130 110 190 110 M70 160 C130 160 130 110 190 110 M250 110 H310 M370 110 C410 110 410 60 450 60 M370 110 C410 110 410 160 450 160";
  return (
    <svg viewBox="0 0 520 220" className="software-visual w-full max-w-[400px]" fill="none">
      <path d={flow} stroke="rgba(147,162,255,0.25)" strokeWidth="2" />
      <path className="software-visual-flow" d={flow} stroke="#93a2ff" strokeWidth="2" strokeDasharray="6 10" />

      {/* inputs */}
      <g>
        <rect x="14" y="38" width="56" height="44" rx="8" fill="#10152b" stroke="rgba(255,255,255,0.15)" />
        <path d="M28 52h28M28 60h20M28 68h24" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" />
        <rect x="14" y="138" width="56" height="44" rx="8" fill="#10152b" stroke="rgba(255,255,255,0.15)" />
        <ellipse cx="42" cy="152" rx="13" ry="4" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
        <path d="M29 152v14c0 2.2 5.8 4 13 4s13-1.8 13-4v-14" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      </g>

      {/* AI step */}
      <rect className="software-visual-pulse" x="190" y="80" width="60" height="60" rx="14" stroke="#93a2ff" strokeWidth="2" />
      <g className="software-visual-core">
        <rect x="190" y="80" width="60" height="60" rx="14" fill="#6b7bff" />
        <path d="M220 94l3.5 9.5 9.5 3.5-9.5 3.5-3.5 9.5-3.5-9.5-9.5-3.5 9.5-3.5z" fill="#0a0d1c" />
      </g>

      {/* review */}
      <rect x="310" y="84" width="60" height="52" rx="10" fill="#10152b" stroke="rgba(255,255,255,0.15)" />
      <path d="M327 111l8 8 16-17" stroke="#5cc8ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* outputs */}
      <rect x="450" y="34" width="56" height="52" rx="8" fill="#10152b" stroke="rgba(255,255,255,0.15)" />
      <rect x="460" y="62" width="7" height="14" rx="1.5" fill="#93a2ff" />
      <rect x="472" y="54" width="7" height="22" rx="1.5" fill="#93a2ff" />
      <rect x="484" y="46" width="7" height="30" rx="1.5" fill="#5cc8ff" />
      <rect x="450" y="134" width="56" height="52" rx="8" fill="#10152b" stroke="rgba(255,255,255,0.15)" />
      <path d="M464 160l28-12-8 26-6-9z" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
