import { CountUp } from "./motion";

/** Splits "От 120 €" / "From €120" into the lead word and the amount. */
export function splitPrice(price: string): { lead: string; amount: string } {
  const match = price.match(/^(\p{L}+)\s+(.*\d.*)$/u);
  return match ? { lead: match[1], amount: match[2] } : { lead: "", amount: price };
}

const SIZES = {
  // The home screen sticker: grows with the half it sits in.
  hero: {
    box: "px-4 py-3 sm:px-6 sm:py-4 md:px-7 md:py-5",
    lead: "text-[0.7rem] sm:text-sm md:text-base",
    amount: "mt-1 text-[clamp(1.9rem,8.5vw,2.6rem)] md:mt-1.5 md:text-[clamp(3rem,4.6vw,4.5rem)]",
  },
  // The price card on the websites page.
  lg: {
    box: "px-6 py-5 sm:px-8 sm:py-6",
    lead: "text-base sm:text-lg",
    amount: "mt-2 text-[clamp(3.4rem,12vw,5.75rem)]",
  },
} as const;

/** The website price sticker: red, tilted, with a light sweep, a pulse and a nudge every few seconds. */
export default function PriceBadge({
  lead,
  amount,
  size = "lg",
  className = "",
}: {
  lead: string;
  amount: string;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const s = SIZES[size];
  return (
    <span className={`price-badge relative isolate inline-flex flex-col rounded-2xl text-left ${s.box} ${className}`}>
      <span aria-hidden="true" className="price-badge-sheen" />
      {lead && <span className={`relative z-10 font-semibold leading-none text-white/85 ${s.lead}`}>{lead}</span>}
      <CountUp
        value={amount}
        className={`relative z-10 whitespace-nowrap font-display font-semibold leading-none tracking-[-0.04em] text-white tabular-nums ${s.amount}`}
      />
    </span>
  );
}
