import type { Dictionary } from "../i18n/dictionaries";
import { CountUp } from "./motion";

const CLIENTS = [
  "12punto",
  "Brush Past",
  "Askemo",
  "FIE Fencing Academy",
  "TDR",
  "Culte",
  "Paperok",
  "Havi 24",
  "Nova Art Space",
  "Arthouse 94",
  "Riolit",
  "One Over Fifty",
  "PureSpace",
  "Mood",
  "BG Green Yard",
];

/** Facts and client names, right under the chooser. */
export default function ClientsStrip({ t }: { t: Dictionary }) {
  return (
    <section aria-label={t.clients.label} className="border-t border-white/10 bg-ink text-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {t.hero.stats.map((s) => (
          <div key={s.label} className="border-white/10 py-8 odd:border-r lg:border-r lg:last:border-r-0 lg:px-8 lg:first:pl-0">
            <dt className="text-sm text-white/50">{s.label}</dt>
            <dd className="mt-2 font-display text-3xl font-medium tabular-nums sm:text-4xl">
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-white/10 py-8">
        <p className="mb-6 text-center text-sm text-white/45">{t.clients.label}</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
          <div className="animate-marquee flex w-max gap-14 pr-14">
            {[...CLIENTS, ...CLIENTS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                aria-hidden={i >= CLIENTS.length}
                className="whitespace-nowrap font-display text-xl font-medium text-white/35"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
