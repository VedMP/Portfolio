/**
 * @file case-studies.ts
 * @description Strongly typed metadata registry for standalone MDX technical case studies.
 * Shared across static route generation, sitemap.xml, CommandPalette, and TechArticle JSON-LD.
 */

export type CaseStudySlug =
  | "honours-thesis"
  | "polyglot-tutor"
  | "smart-document-assistant";

export interface CaseStudyMetric {
  label: string;
  value: string;
  detail: string;
}

export interface CaseStudyMeta {
  slug: CaseStudySlug;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  category: string;
  tags: string[];
  metrics: CaseStudyMetric[];
  githubUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
}

export const CASE_STUDIES: readonly CaseStudyMeta[] = [
  {
    slug: "honours-thesis",
    number: "01",
    title: "Multi-Agent AI for Code Comprehension",
    subtitle: "Honours B.Sc. Thesis · SEER Lab @ Ontario Tech University",
    description:
      "Designing multi-agent AI scaffolding to preserve developer mental models and program comprehension in AI-assisted and conversational coding workflows at Ontario Tech's SEER Lab.",
    publishedAt: "2026-09-15",
    updatedAt: "2026-12-22",
    readingTime: "6 min read",
    category: "AI Agents & Software Engineering Research",
    tags: [
      "Multi-Agent AI",
      "Program Comprehension",
      "LLM Systems",
      "Python",
      "Software Engineering Research",
      "AST Analysis",
    ],
    metrics: [
      {
        label: "Research Lab",
        value: "SEER Lab",
        detail: "Ontario Tech University",
      },
      {
        label: "Supervision",
        value: "Bradbury & Collins",
        detail: "Honours B.Sc. Thesis",
      },
      {
        label: "Architecture",
        value: "Multi-Agent",
        detail: "Structural + Verification Loop",
      },
    ],
    externalUrl: "https://sqrlab.ca",
    externalLabel: "SEER Lab (sqrlab.ca)",
  },
  {
    slug: "polyglot-tutor",
    number: "02",
    title: "Polyglot Tutor: Multi-Agent Verification & Provider Failover",
    subtitle: "HackHive 2026 · 36-Hour Sprint MVP",
    description:
      "Architecting an 18-language Flask REST backend with an Abstract Base Class provider layer (OpenAI/Gemini hot-swap) and a two-agent Teacher–TA LangChain verification loop in 36 hours.",
    publishedAt: "2026-01-25",
    updatedAt: "2026-12-22",
    readingTime: "5 min read",
    category: "Applied AI & Backend Systems",
    tags: [
      "Python",
      "Flask",
      "LangChain",
      "OpenAI API",
      "Gemini API",
      "Multi-Agent Systems",
      "REST APIs",
    ],
    metrics: [
      {
        label: "Languages",
        value: "18",
        detail: "Structured lesson pipelines",
      },
      {
        label: "Sprint Window",
        value: "36 Hours",
        detail: "HackHive 2026 MVP",
      },
      {
        label: "Verification",
        value: "2-Agent",
        detail: "Teacher + TA audit loop",
      },
    ],
    githubUrl: "https://github.com/PolygotTutor/PolyglotTutor/tree/develop",
  },
  {
    slug: "smart-document-assistant",
    number: "03",
    title: "Smart Document Assistant: Grounded PDF RAG on IBM watsonx.ai",
    subtitle: "IBM Generative AI Engineering Capstone",
    description:
      "Engineering a local-first Retrieval-Augmented Generation workbench pairing 1000-character overlapping LangChain splits, IBM Slate-125m embeddings, ChromaDB persistence, and Granite-3.2-8b-instruct.",
    publishedAt: "2026-02-10",
    updatedAt: "2026-12-22",
    readingTime: "5 min read",
    category: "Retrieval-Augmented Generation",
    tags: [
      "Python",
      "LangChain",
      "IBM watsonx.ai",
      "ChromaDB",
      "Gradio",
      "RAG",
      "Vector Search",
    ],
    metrics: [
      {
        label: "Chunk Window",
        value: "1000 / 100",
        detail: "Chars per chunk / overlap",
      },
      {
        label: "Model Stack",
        value: "Granite + Slate",
        detail: "IBM watsonx.ai",
      },
      {
        label: "Vector Index",
        value: "ChromaDB",
        detail: "Local on-disk store",
      },
    ],
    githubUrl:
      "https://github.com/VedMP/IBM-Generative-AI-Engineering-Capstone-Project-Ved-Patel",
  },
] as const;

export function getCaseStudyBySlug(slug: string): CaseStudyMeta | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
