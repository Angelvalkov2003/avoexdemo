import { ImageResponse } from "next/og";
import { dictionaries } from "../../../i18n/dictionaries";
import { LOCALES, PAGES, type Locale, type Page } from "../../../i18n/locales";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => PAGES.map((page) => ({ locale, page })));
}

const SIZE = { width: 1200, height: 630 };

/** Fetch a subset of a Google font (TTF) that covers exactly the given text, incl. Cyrillic. */
async function loadGoogleFont(family: string, weight: number, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!src) throw new Error(`Font ${family} not found`);
  return (await fetch(src)).arrayBuffer();
}

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string; page: string }> }) {
  const { locale, page } = (await params) as { locale: Locale; page: Page };
  const t = dictionaries[locale] ?? dictionaries.en;
  const track = page === "websites" ? t.tracks.web : page === "software" ? t.tracks.software : null;
  const headline = track ? track.hero.title : t.choose.heading;
  const tagline = track
    ? `${track.hero.priceLabel} ${track.hero.price}`
    : `${t.choose.web.title} · ${t.choose.software.title}`;
  const allText = `avoex${headline}${tagline}avoex.vercel.app`;

  let fonts: { name: string; data: ArrayBuffer; weight: 400 | 500; style: "normal" }[] = [];
  try {
    const [display, sans] = await Promise.all([
      loadGoogleFont("Unbounded", 500, allText),
      loadGoogleFont("Geist", 400, allText),
    ]);
    fonts = [
      { name: "Unbounded", data: display, weight: 500, style: "normal" },
      { name: "Geist", data: sans, weight: 400, style: "normal" },
    ];
  } catch {
    // Fall back to the bundled font rather than failing the build.
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0d1c",
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(107,123,255,0.45), transparent 55%), radial-gradient(circle at 100% 100%, rgba(92,200,255,0.22), transparent 50%)",
          color: "#ffffff",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <path d="M32 6 58 52h-7.2L32 18.4 13.2 52H6L32 6Z" fill="#93a2ff" />
            <path
              d="M17.5 52 25 39.2c1.3-2.2 3-3.2 5.4-3.2H42l2.9 4.8H30.6c-.9 0-1.5.4-2 1.2L22.3 52h-4.8Z"
              fill="#ffffff"
            />
          </svg>
          <span style={{ fontFamily: "Unbounded", fontSize: 40, letterSpacing: -1 }}>avoex</span>
        </div>

        <div
          style={{
            display: "flex",
            fontFamily: "Unbounded",
            fontSize: headline.length > 70 ? 54 : 62,
            lineHeight: 1.12,
            letterSpacing: -1.5,
            maxWidth: 1040,
          }}
        >
          {headline}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "rgba(255,255,255,0.6)" }}>
          <span style={{ maxWidth: 760 }}>{tagline}</span>
          <span style={{ color: "#93a2ff" }}>avoex.vercel.app</span>
        </div>
      </div>
    ),
    { ...SIZE, fonts: fonts.length ? fonts : undefined },
  );
}
