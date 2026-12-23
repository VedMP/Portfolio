/**
 * @file seo.ts
 * @description Generates structured JSON-LD Schema.org data for search engine discovery
 * on https://vedpatel.ca (Person, WebSite, SoftwareSourceCode, and TechArticle).
 */

import { PERSONAL_INFO, PROJECTS } from "@/core/data";
import type { CaseStudyMeta } from "@/core/case-studies";

export const SITE_URL = "https://vedpatel.ca";

export const DEFAULT_OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Ved Patel — 2027 New-Grad AI / ML & Software Engineer",
} as const;

export function generatePersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PERSONAL_INFO.name,
    url: SITE_URL,
    jobTitle: "2027 New-Grad AI / ML & Software Engineer",
    description: PERSONAL_INFO.subheadline,
    email: PERSONAL_INFO.email,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PERSONAL_INFO.institution,
      url: "https://ontariotechu.ca",
    },
    knowsAbout: [
      "Multi-Agent AI Systems",
      "Program Comprehension",
      "Retrieval-Augmented Generation (RAG)",
      "Machine Learning Engineering",
      "Systems Programming",
      "C++",
      "Python",
      "LangChain",
      "ChromaDB",
      "IBM watsonx.ai",
      "Next.js",
      "TypeScript",
      "Software Quality Assurance",
    ],
    sameAs: [
      PERSONAL_INFO.socials.github,
      PERSONAL_INFO.socials.githubAcademic,
      PERSONAL_INFO.socials.linkedin,
    ],
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Ved Patel — 2027 New-Grad AI / ML & Software Engineer",
    description: PERSONAL_INFO.subheadline,
    author: {
      "@id": `${SITE_URL}/#person`,
    },
    inLanguage: "en-CA",
  };
}

export function generateProjectsSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: PROJECTS.map((proj, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "SoftwareSourceCode",
        name: proj.title,
        description: proj.summary,
        ...(proj.githubUrl ? { codeRepository: proj.githubUrl } : {}),
        ...(proj.caseStudySlug
          ? { url: `${SITE_URL}/projects/${proj.caseStudySlug}/` }
          : {}),
        programmingLanguage: proj.tags.join(", "),
        author: {
          "@id": `${SITE_URL}/#person`,
        },
      },
    })),
  };
}

export function generateTechArticleSchema(study: CaseStudyMeta) {
  const articleUrl = `${SITE_URL}/projects/${study.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${articleUrl}#article`,
    headline: study.title,
    alternativeHeadline: study.subtitle,
    description: study.description,
    url: articleUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    datePublished: study.publishedAt,
    dateModified: study.updatedAt,
    inLanguage: "en-CA",
    proficiencyLevel: "Expert",
    articleSection: study.category,
    keywords: study.tags.join(", "),
    about: study.tags,
    author: {
      "@id": `${SITE_URL}/#person`,
    },
    publisher: {
      "@id": `${SITE_URL}/#person`,
    },
    ...(study.githubUrl ? { codeRepository: study.githubUrl } : {}),
  };
}
