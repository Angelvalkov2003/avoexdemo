"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { LogoMark } from "./icons";

type World = "web" | "software";
type Choice = World | null;

type Side = {
  href: string;
  label: string;
  title: string;
  description: string;
  cta: string;
  visual: ReactNode;
  badge?: ReactNode;
};

const MOBILE = "(max-width: 767px)";
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const depth = (px: number) => ({ "--depth": `${px}px` }) as CSSProperties;

/**
 * Two worlds side by side, split by a seam (the CSS variable --seam, see globals.css).
 * Computer: the half under the mouse widens, the drawings follow the cursor, a click opens that track.
 * Phone: the halves stay side by side; the switch, a tap or a swipe widens one world and shows its
 * text and button, while the other folds into a narrow strip.
 */
export default function ChoiceStage({ question, web, software }: { question: string; web: Side; software: Side }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [choice, setChoice] = useState<Choice>(null);
  const router = useRouter();

  const isMobile = () => window.matchMedia(MOBILE).matches;
  const stateOf = (me: World) => (choice === null ? "neutral" : choice === me ? "open" : "closed");

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const my = ((e.clientY - r.top) / r.height) * 2 - 1;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
    });
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--mx", "0");
    ref.current?.style.setProperty("--my", "0");
  };

  // Swipe: to the right pushes the seam right and widens websites; to the left widens software.
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start || !isMobile()) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    setChoice(dx > 0 ? "web" : "software");
  };

  // A click on an empty part of a half: on a phone it picks that world, on a computer it opens the track.
  const pick = (me: World, href: string) => (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (isMobile()) setChoice(me);
    else router.push(href);
  };

  const panel = (me: World, side: Side, light: boolean) => (
    <div
      className={`choice-panel ${light ? "choice-panel--web bg-paper text-ink" : "choice-panel--software bg-ink text-white"}`}
      data-state={stateOf(me)}
      onClick={pick(me, side.href)}
    >
      {!light && <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />}
      <div className="choice-body">
        <div className="choice-parallax" style={depth(light ? -16 : 16)}>
          <div className="choice-visual" aria-hidden="true">
            {side.visual}
          </div>
        </div>
        {side.badge && (
          <div className="choice-parallax choice-badge" style={depth(light ? -30 : 30)}>
            {side.badge}
          </div>
        )}
        <h2 className="choice-in choice-title font-display" style={d(light ? 750 : 820)}>
          {side.title}
        </h2>
        <div className="choice-more">
          <p className={`choice-in choice-text ${light ? "text-ink/65" : "text-white/60"}`} style={d(light ? 850 : 920)}>
            {side.description}
          </p>
          <div className="choice-in choice-actions" style={d(light ? 950 : 1020)}>
            <a href={side.href} className={`choice-cta ${light ? "choice-cta--dark" : "choice-cta--light"}`}>
              {side.cta}
              <Arrow />
            </a>
          </div>
        </div>
      </div>
      <span aria-hidden="true" className={`choice-vert ${light ? "text-signal" : "text-peri"}`}>
        {side.label}
      </span>
    </div>
  );

  return (
    <div
      ref={ref}
      data-choice={choice ?? "none"}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="choice relative overflow-hidden"
    >
      <p className="sr-only">{question}</p>
      {panel("web", web, true)}
      {panel("software", software, false)}

      <span aria-hidden="true" className="choice-divider" />
      <Medallion text={question} />

      {/* Phone: the switch in the middle */}
      <div role="group" aria-label={question} className="choice-switch">
        <span aria-hidden="true" className="choice-switch-thumb" />
        <button type="button" aria-pressed={choice === "web"} onClick={() => setChoice("web")} className={choice === "web" ? "is-on" : ""}>
          {web.label}
        </button>
        <button
          type="button"
          aria-pressed={choice === "software"}
          onClick={() => setChoice("software")}
          className={choice === "software" ? "is-on" : ""}
        >
          {software.label}
        </button>
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="choice-arrow h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The badge on the seam: the Avoex mark inside the question, written around a turning ring. */
function Medallion({ text }: { text: string }) {
  const r = 40;
  const len = 2 * Math.PI * r;
  const ring = text.length > 16 ? `${text} · ` : `${text} · ${text} · `;
  return (
    <span aria-hidden="true" className="choice-medallion">
      <svg viewBox="0 0 100 100" className="choice-ring absolute inset-0 h-full w-full">
        <defs>
          <path id="choice-ring-path" d={`M50,50 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`} />
        </defs>
        <text className="fill-ink font-display text-[7px] font-medium" style={{ letterSpacing: "0.08em" }}>
          <textPath href="#choice-ring-path" textLength={len.toFixed(1)} lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <LogoMark className="choice-mark relative h-[42%] w-[42%] text-ink" />
    </span>
  );
}
