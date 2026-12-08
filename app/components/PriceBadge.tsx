import { CountUp } from "./motion";

/** Splits "От 120 €" / "From €120" into the lead word and the amount. */
export function splitPrice(price: string): { lead: string; amount: string } {
  const match = price.match(/^(\p{L}+)\s+(.*\d.*)$/u);
  return match ? { lead: match[1], amount: match[2] } : { lead: "", amount: price };
}

/**
 * The loud price sticker: red, tilted, with a light sweep and a soft pulse.
 * `tone="calm"` gives the same shape in periwinkle for the software side.
 */
export default function PriceBadge({
  lead,
  amount,
  tone = "signal",
  size = "md",
  className = "",
}: {
  lead: string;
  amount: string;
  tone?: "signal" | "calm";
  size?: "md" | "lg";
  className?: string;
}) {
  const signal = tone === "signal";
  return (
    <span
      className={`price-badge ${signal ? "price-badge--signal" : "price-badge--calm"} relative isolate inline-flex flex-col overflow-hidden rounded-2xl ${
        size === "lg" ? "px-6 py-5 sm:px-8 sm:py-6" : "px-3 py-2.5 sm:px-5 sm:py-3.5"
      } ${className}`}
    >
      {lead && (
        <span
          className={`relative z-10 font-semibold leading-none ${
            size === "lg" ? "text-base sm:text-lg" : "text-[0.7rem] sm:text-sm"
          } ${signal ? "text-white/85" : "text-ink/70"}`}
        >
          {lead}
        </span>
      )}
      <CountUp
        value={amount}
        className={`relative z-10 whitespace-nowrap font-display font-semibold leading-none tracking-[-0.04em] tabular-nums ${
          size === "lg"
            ? "mt-2 text-[clamp(3.4rem,12vw,5.75rem)]"
            : "mt-1 text-[1.7rem] sm:mt-1.5 sm:text-[2.6rem] xl:text-[3rem]"
        } ${signal ? "text-white" : "text-ink"}`}
      />
    </span>
  );
}
