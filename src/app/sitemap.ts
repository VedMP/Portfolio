/**
 * @file sitemap.ts
 * @description Static sitemap.xml generator indexing the root portfolio and standalone routes.
 */

import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vedmpatel.me";
  const lastModified = new Date();

  return [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/projects/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/experience/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/about/`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
