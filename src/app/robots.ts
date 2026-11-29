/**
 * @file robots.ts
 * @description Static robots.txt generator advertising crawler access and sitemap location.
 */

import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://vedmpatel.me/sitemap.xml",
  };
}
