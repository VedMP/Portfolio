/**
 * @file sitemap.ts
 * @description Static sitemap.xml generator indexing https://vedpatel.ca,
 * standalone portfolio sections, and MDX engineering case studies.
 */

import { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/core/case-studies";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/projects/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/experience/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about/`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((study) => ({
    url: `${SITE_URL}/projects/${study.slug}/`,
    lastModified: new Date(study.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...coreRoutes, ...caseStudyRoutes];
}
