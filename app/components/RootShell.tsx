import { Geist, Unbounded } from "next/font/google";
import Script from "next/script";
import type { Viewport } from "next";
import type { Locale } from "../i18n/dictionaries";
import "../globals.css";

export { buildMetadata } from "./seo";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0d1c",
  width: "device-width",
  initialScale: 1,
};

export default function RootShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale} className={`${geist.variable} ${unbounded.variable}`}>
      <body className="antialiased">
        {children}

        <Script src="https://www.googletagmanager.com/gtag/js?id=G-XLW40HKPCD" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XLW40HKPCD');`}
        </Script>
        <Script
          id="cookieyes"
          src="https://cdn-cookieyes.com/client_data/983abe5f4f4ae8da2d9ee5e4/script.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
