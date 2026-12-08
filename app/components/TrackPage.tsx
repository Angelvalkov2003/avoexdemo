import type { Dictionary, TrackId } from "../i18n/dictionaries";
import { pagePath } from "../i18n/locales";
import Contact from "./Contact";
import FAQ from "./FAQ";
import Footer from "./Footer";
import { ArrowRight, Check } from "./icons";
import Navigation from "./Navigation";
import PriceBadge from "./PriceBadge";
import SplitWords from "./SplitWords";
import Process from "./Process";
import Reveal from "./Reveal";
import Work, { MoreProjects } from "./Work";
import { JsonLd } from "./seo";

const PAGE = { web: "websites", software: "software" } as const;

/** A track page: hero with the price, what we offer, projects, then the shared sections. */
export default function TrackPage({ t, track }: { t: Dictionary; track: TrackId }) {
  const data = t.tracks[track];
  const isWeb = track === "web";

  return (
    <>
      <Navigation t={t} page={PAGE[track]} />
      <main>
        <TrackHero t={t} track={track} />
        <Offer t={t} track={track} />
        {isWeb ? (
          <>
            <Work t={t} projects={t.work.webFeatured} title={data.work.title} subtitle={data.work.subtitle} />
            <MoreProjects t={t} />
          </>
        ) : (
          <Work t={t} projects={t.work.featured} title={data.work.title} subtitle={data.work.subtitle} />
        )}
        <Process t={t} />
        <FAQ faq={t.faq} />
        <Contact t={t} defaultService={data.contactService} />
      </main>
      <Footer t={t} page={PAGE[track]} />
      <JsonLd t={t} page={PAGE[track]} />
    </>
  );
}

function TrackHero({ t, track }: { t: Dictionary; track: TrackId }) {
  const data = t.tracks[track];
  const light = track === "web";

  return (
    <section
      className={`relative overflow-hidden pt-18 ${light ? "bg-paper text-ink" : "bg-ink text-white"}`}
    >
      {!light && <div className="bg-grid pointer-events-none absolute inset-0" />}
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-28">
        <TrackSwitch t={t} current={track} light={light} />

        <div className="mt-8 grid gap-10 sm:mt-12 sm:gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div>
            <h1 className="font-display text-[clamp(2rem,5.6vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.025em] text-balance">
              <SplitWords text={data.hero.title} delay={0.1} step={0.05} />
            </h1>
            <p style={{ animationDelay: "0.45s" }} className={`animate-fade-up mt-7 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl ${light ? "text-ink/65" : "text-white/65"}`}>
              {data.hero.subtitle}
            </p>
            <div className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.6s" }}>
              <a
                href="#contact"
                className={`btn-glint group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-semibold transition-colors ${
                  light ? "bg-ink text-white hover:bg-signal" : "bg-white text-ink hover:bg-peri"
                }`}
              >
                {data.hero.primary}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#work"
                className={`inline-flex items-center justify-center rounded-full border px-7 py-4 font-semibold transition-colors ${
                  light ? "border-ink/15 hover:border-ink/40 hover:bg-white" : "border-white/15 hover:border-white/40 hover:bg-white/5"
                }`}
              >
                {data.hero.secondary}
              </a>
            </div>
          </div>

          <div
            className={`price-card animate-fade-up rounded-3xl border p-6 sm:p-9 ${
              light ? "order-first border-ink/10 bg-white lg:order-none" : "border-white/10 bg-white/[0.04]"
            }`}
            style={{ animationDelay: "0.25s" }}
          >
            {light ? (
              <PriceBadge lead={data.hero.priceLabel} amount={data.hero.price} />
            ) : (
              <>
                <p className="text-sm font-medium text-white/55">{data.hero.priceLabel}</p>
                <p className="mt-2 font-display text-[clamp(3.5rem,11vw,6.5rem)] font-medium leading-none tracking-[-0.04em]">
                  {data.hero.price}
                </p>
              </>
            )}
            <p className={`mt-7 leading-relaxed text-pretty ${light ? "text-ink/65" : "text-white/60"}`}>
              {data.hero.priceNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Segmented control to jump between the two tracks. */
function TrackSwitch({ t, current, light }: { t: Dictionary; current: TrackId; light: boolean }) {
  const items: TrackId[] = ["web", "software"];
  return (
    <nav
      aria-label={t.choose.question}
      className={`inline-flex rounded-full border p-1 text-sm font-semibold ${
        light ? "border-ink/10 bg-white" : "border-white/10 bg-white/[0.04]"
      }`}
    >
      {items.map((id) => {
        const active = id === current;
        return (
          <a
            key={id}
            href={pagePath(t.locale, PAGE[id])}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-4 py-2 transition-colors sm:px-5 ${
              active
                ? light
                  ? "bg-ink text-white"
                  : "bg-white text-ink"
                : light
                  ? "text-ink/60 hover:text-ink"
                  : "text-white/60 hover:text-white"
            }`}
          >
            {t.tracks[id].label}
          </a>
        );
      })}
    </nav>
  );
}

function Offer({ t, track }: { t: Dictionary; track: TrackId }) {
  const offer = t.tracks[track].offer;
  return (
    <section id="offer" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-ink text-balance sm:text-4xl lg:text-5xl">
            {offer.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/60 text-pretty">{offer.subtitle}</p>
        </Reveal>

        <div className="mt-16 grid gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {offer.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.08} className="draw-line pt-6 text-ink">
              <h3 className="font-display text-xl font-medium tracking-tight text-ink sm:text-2xl">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/60 text-pretty">{item.description}</p>
              <ul className="mt-5 space-y-2">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-ink/80">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-peri-strong" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
