/**
 * @file manifest.ts
 * @description Static Web App Manifest (/manifest.webmanifest) for browser & PWA metadata.
 */

import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ved Patel — 2027 New-Grad AI / ML & Software Engineer",
    short_name: "Ved Patel",
    description:
      "Honours Computer Science student & SEER Lab Honours Thesis researcher at Ontario Tech University (3.97 / 4.30 GPA). Seeking 2027 New-Grad AI / ML & Software Engineering roles.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#09090b",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
