/**
 * @file types.ts
 * @description Core TypeScript contracts for Ved Patel's portfolio.
 * Strictly aligned with verified academic, research, and project records.
 */

export interface Project {
  id: string;
  slug: string;
  caseStudySlug: "honours-thesis" | "polyglot-tutor" | "smart-document-assistant";
  number: string;
  year: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  githubUrl: string;
  image?: string;
}

export type ExperienceType = "research" | "hackathon" | "simulation";

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  title: string;
  institution: string;
  institutionUrl: string;
  period: string;
  summary: string;
  compact?: boolean;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  year: string;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}
