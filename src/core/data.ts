/**
 * @file data.ts
 * @description Centralized, factually verified data repository for Ved Patel.
 * Aligned with official Resume, Ontario Tech University Transcript, and SEER Lab profile:
 * - Cumulative GPA: 3.97 / 4.30 (75 earned credit hours)
 * - President's List (Fall 2023 – Winter 2025) & Dean's List (Fall 2025)
 * - Honours Thesis Researcher, SEER Lab (sqrlab.ca), supervised by Dr. Jeremy Bradbury & Dr. Christopher Collins
 * - Smart Document Assistant (IBM Capstone — 1000-char chunks, 100-char overlap)
 * - Polyglot Tutor (HackHive 2026 — 18 languages, 36-hour sprint)
 * - Electronic Arts Software Engineering Job Simulation (Forage, Oct 2025 — C++, UML, Memory Optimization)
 * - IBM Generative AI Engineering Professional Certificate (Coursera / IBM, 2026)
 */

import {
  Project,
  ExperienceItem,
  SkillGroup,
  CertificateItem,
} from "./types";

export const PERSONAL_INFO = {
  name: "Ved Patel",
  fullName: "Ved M. Patel",
  role: "2027 New-Grad AI / ML & Software Engineer",
  headline: "2027 New-Grad AI / ML & Software Engineering · Honours CS @ Ontario Tech",
  subheadline:
    "Honours CS student and SEER Lab thesis researcher at Ontario Tech University (3.97 / 4.30 GPA) targeting 2027 New-Grad AI / ML and Software Engineering roles—building multi-agent systems, grounded RAG pipelines, and C++ software.",
  location: "Scarborough / Oshawa, ON, Canada",
  shortLocation: "Toronto / Oshawa, ON",
  institution: "Ontario Tech University",
  degree: "Honours B.Sc. in Computer Science",
  gpa: "3.97 / 4.30",
  academicStanding: "4× President's List (2023–25) · Dean's List (Fall 2025)",
  availability: "2027 New-Grad AI / ML & Software Engineering · April / May 2027",
  graduation: "April 2027",
  email: "contact@vedpatel.ca",
  resumePath: "/Ved_Patel_Resume.pdf",
  transcriptPath: "/Ved_Patel_Transcript.pdf",
  socials: {
    github: "https://github.com/VedMP",
    githubAcademic: "https://github.com/VedPatel169",
    linkedin: "https://www.linkedin.com/in/ved-patel-cs/",
  },
} as const;

export const PROJECTS: Project[] = [
  {
    id: "honours-thesis",
    slug: "honours-thesis",
    caseStudySlug: "honours-thesis",
    number: "01",
    year: "2026–2027",
    title: "Multi-Agent AI for Code Comprehension",
    subtitle: "Honours B.Sc. Thesis · SEER Lab, Ontario Tech",
    summary:
      "Multi-agent architecture separating AST-grounded structural analysis, pedagogical comprehension checkpoints, and explanation verification to preserve developer mental models in AI-assisted coding. Supervised by Dr. Jeremy Bradbury & Dr. Christopher Collins.",
    tags: ["Python", "Multi-Agent AI", "LLM Orchestration", "AST Analysis"],
    githubUrl: "https://github.com/VedMP",
  },
  {
    id: "smart-document-assistant",
    slug: "smart-document-assistant",
    caseStudySlug: "smart-document-assistant",
    number: "02",
    year: "2026",
    title: "Smart Document Assistant",
    subtitle: "IBM Generative AI Engineering Capstone",
    summary:
      "Local-first PDF RAG workbench pairing 1000-character overlapping LangChain splits, IBM Slate-125m embeddings, persistent ChromaDB vector storage, and watsonx.ai Granite-3.2-8b-instruct behind an interactive Gradio UI.",
    tags: ["Python", "LangChain", "IBM watsonx.ai", "ChromaDB", "Gradio"],
    githubUrl:
      "https://github.com/VedMP/IBM-Generative-AI-Engineering-Capstone-Project-Ved-Patel",
    image: "/projects/QA_bot.png",
  },
  {
    id: "polyglot-tutor",
    slug: "polyglot-tutor",
    caseStudySlug: "polyglot-tutor",
    number: "03",
    year: "Jan 2026",
    title: "Polyglot Tutor",
    subtitle: "HackHive 2026 · 36-Hour Sprint MVP",
    summary:
      "Python Flask backend orchestrating interactive language lessons across 18 languages, combining an Abstract Base Class provider layer (OpenAI / Gemini hot-swap) with a two-agent Teacher–TA verification loop.",
    tags: ["Python", "Flask", "LangChain", "OpenAI API", "Gemini API", "React"],
    githubUrl: "https://github.com/PolygotTutor/PolyglotTutor/tree/develop",
    image: "/projects/Polyglot_Tutor.png",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "seer-lab-thesis",
    type: "research",
    title: "Undergraduate Honours Thesis Researcher",
    institution: "SEER Lab — Ontario Tech University",
    institutionUrl: "https://sqrlab.ca",
    period: "2026 – Present",
    summary:
      "Designing role-specialized multi-agent AI pipelines for code comprehension under Dr. Jeremy Bradbury & Dr. Christopher Collins, pairing AST-grounded context extraction with empirical evaluation against single-pass LLM baselines.",
  },
  {
    id: "hackhive-2026",
    type: "hackathon",
    title: "Backend & AI Orchestration Engineer — HackHive 2026",
    institution: "Ontario Tech CS Club",
    institutionUrl: "https://www.otucsclub.dev/",
    period: "Jan 2026",
    summary:
      "Architected the 18-language Flask REST backend for Polyglot Tutor in 36 hours, decoupling OpenAI and Gemini drivers via Python ABCs and auditing generated lessons with a secondary LangChain TA verifier.",
  },
  {
    id: "ea-simulation-2025",
    type: "simulation",
    title: "EA Sports College Football Simulation",
    institution: "Electronic Arts (Forage)",
    institutionUrl: "https://www.theforage.com/",
    period: "Oct 2025",
    summary: "C++, UML class modeling, and memory refactoring.",
    compact: true,
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "IBM Generative AI Engineering Professional Certificate",
    issuer: "IBM / Coursera",
    year: "2026",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Languages",
    skills: ["Python", "C++", "Java", "TypeScript", "SQL", "JavaScript"],
  },
  {
    name: "AI & Data Engineering",
    skills: [
      "LangChain",
      "IBM watsonx.ai",
      "ChromaDB",
      "OpenAI API",
      "Gemini API",
      "RAG",
      "Multi-Agent Systems",
      "NumPy",
      "Pandas",
      "Scikit-learn",
    ],
  },
  {
    name: "Web & API Frameworks",
    skills: ["Next.js 16", "React 19", "MDX", "Flask", "Gradio", "Tailwind CSS v4", "REST APIs"],
  },
  {
    name: "Systems & Tooling",
    skills: ["Linux", "Git", "GitHub", "UML", "Docker", "PostgreSQL"],
  },
];
