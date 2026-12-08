import type { MetadataRoute } from "next";
import { en } from "./i18n/dictionaries";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: en.meta.title,
    short_name: "Avoex",
    description: en.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0d1c",
    theme_color: "#0a0d1c",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
