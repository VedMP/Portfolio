"use client";

/**
 * @file Projects.tsx
 * @description Domain-filterable engineering case studies with multi-expandable
 * architecture drawers (flagship Project 01 expanded by default), C++ struct memory
 * tables, Cloudflare edge topology visuals, hash/event auto-expansion, and accessible
 * keyboard-scrollable source code blocks.
 */

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { PROJECTS } from "@/core/data";
import { Project, ProjectCategory } from "@/core/types";
import { useToast } from "@/components/ui/Toast";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = [
  "All",
  "AI & Systems",
  "Systems & C++",
  "Full Stack & Edge",
];

const CPP_STRUCT_LAYOUT = [
  { offset: "0x00", field: "player_id", type: "uint32_t", size: "4 B" },
  { offset: "0x04", field: "speed_rating", type: "float", size: "4 B" },
  { offset: "0x08", field: "stamina_ratio", type: "float", size: "4 B" },
  { offset: "0x0C", field: "position_code", type: "uint16_t", size: "2 B" },
  { offset: "0x0E", field: "status_flags", type: "uint16_t", size: "2 B" },
];

const THESIS_PIPELINE_STAGES = [
  {
    stage: "Structural Indexer",
    target: "AST & Symbol Map",
    policy: "Extracts module boundaries, call graphs, and state entry points",
  },
  {
    stage: "Invariant Analyst",
    target: "Control-Flow Focus",
    policy: "Isolates critical branches, assumptions, and failure edges",
  },
  {
    stage: "Scaffolding Agent",
    target: "Active Checkpoints",
    policy: "Prompts targeted reasoning instead of passive prose summaries",
  },
  {
    stage: "Verification Auditor",
    target: "Mental-Model Check",
    policy: "Audits developer explanations against grounded source symbols",
  },
];

const EDGE_PIPELINE_STAGES = [
  {
    stage: "Edge TLS & Headers",
    target: "Anycast POP (_headers)",
    policy: "HSTS 2y · Turnstile-scoped CSP · COOP · CORP · Immutable static cache",
  },
  {
    stage: "Static App + MDX",
    target: "Next.js 16 (output: export)",
    policy: "Self-hosted Geist fonts · MDX case studies · Zero third-party trackers",
  },
  {
    stage: "POST /api/contact",
    target: "Cloudflare V8 Isolate",
    policy: "Origin + Sec-Fetch-Site → 10 KB cap → Turnstile → cloudflare:email",
  },
];

function ProjectVisual({ project }: { project: Project }) {
  if (project.visualType === "cpp-memory") {
    return (
      <div className="rounded-lg border border-border bg-surface overflow-hidden">
        <div className="px-3.5 py-2 border-b border-border bg-surface-subtle flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="font-medium text-foreground">
            struct PlayerAttributeBlock
          </span>
          <span className="text-accent tabular-nums">sizeof = 16 B · 0 B pad</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-[11px] tabular-nums">
            <caption className="visually-hidden">
              C++ PlayerAttributeBlock contiguous struct byte layout
            </caption>
            <thead>
              <tr className="border-b border-border text-subtle">
                <th scope="col" className="px-3.5 py-1.5 font-medium">
                  Offset
                </th>
                <th scope="col" className="px-3.5 py-1.5 font-medium">
                  Field
                </th>
                <th scope="col" className="px-3.5 py-1.5 font-medium">
                  Type
                </th>
                <th scope="col" className="px-3.5 py-1.5 font-medium text-right">
                  Size
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {CPP_STRUCT_LAYOUT.map((row) => (
                <tr key={row.offset}>
                  <td className="px-3.5 py-1.5 text-accent">{row.offset}</td>
                  <td className="px-3.5 py-1.5 text-foreground">{row.field}</td>
                  <td className="px-3.5 py-1.5 text-muted">{row.type}</td>
                  <td className="px-3.5 py-1.5 text-right text-muted">
                    {row.size}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-3.5 py-2 border-t border-border bg-surface-subtle font-mono text-[11px] text-muted flex items-center justify-between gap-2">
          <span>std::vector::reserve()</span>
          <span className="text-foreground shrink-0 tabular-nums">
            4 structs / 64 B L1 line
          </span>
        </div>
      </div>
    );
  }

  if (project.visualType === "multi-agent-comprehension") {
    return (
      <div className="rounded-lg border border-border bg-surface overflow-hidden">
        <div className="px-3.5 py-2 border-b border-border bg-surface-subtle flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="font-medium text-foreground">
            SEER Lab · Multi-Agent Loop
          </span>
          <span className="text-accent">Ontario Tech</span>
        </div>

        <div className="divide-y divide-border">
          {THESIS_PIPELINE_STAGES.map((row, idx) => (
            <div key={row.stage} className="px-3.5 py-2.5 space-y-0.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-foreground">
                  <span className="font-mono text-accent mr-1.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  {row.stage}
                </span>
                <span className="font-mono text-[11px] text-muted shrink-0">
                  {row.target}
                </span>
              </div>
              <div className="font-mono text-[11px] text-subtle">
                {row.policy}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.visualType === "edge-topology") {
    return (
      <div className="rounded-lg border border-border bg-surface overflow-hidden">
        <div className="px-3.5 py-2 border-b border-border bg-surface-subtle flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="font-medium text-foreground">
            Request Boundary · vedpatel.ca
          </span>
          <span className="text-accent">Static + V8 Isolate</span>
        </div>

        <div className="divide-y divide-border">
          {EDGE_PIPELINE_STAGES.map((row, idx) => (
            <div key={row.stage} className="px-3.5 py-2.5 space-y-0.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-foreground">
                  <span className="font-mono text-accent mr-1.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  {row.stage}
                </span>
                <span className="font-mono text-[11px] text-muted shrink-0">
                  {row.target}
                </span>
              </div>
              <div className="font-mono text-[11px] text-subtle">
                {row.policy}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.image) {
    return (
      <div className="relative aspect-16/10 w-full rounded-lg overflow-hidden border border-border bg-surface-subtle">
        <Image
          src={project.image}
          alt={`${project.title} application interface`}
          fill
          sizes="(max-width: 1024px) 100vw, 440px"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return null;
}

export default function Projects() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [expandedIds, setExpandedIds] = useState<string[]>(["honours-thesis"]);
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const openProjectById = (projectId: string) => {
      if (!PROJECTS.some((p) => p.id === projectId)) return;
      setFilter("All");
      setExpandedIds((prev) =>
        prev.includes(projectId) ? prev : [...prev, projectId]
      );
    };

    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#project-")) {
        openProjectById(hash.slice("#project-".length));
      }
    };

    const handleSelectProjectEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ projectId?: string }>).detail;
      if (detail?.projectId) {
        openProjectById(detail.projectId);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener(
      "portfolio:select-project",
      handleSelectProjectEvent
    );
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener(
        "portfolio:select-project",
        handleSelectProjectEvent
      );
    };
  }, []);

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const allVisibleExpanded =
    visibleProjects.length > 0 &&
    visibleProjects.every((p) => expandedIds.includes(p.id));

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleExpandAll = () => {
    if (allVisibleExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(visibleProjects.map((p) => p.id));
    }
  };

  const copySnippet = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedSnippetId(id);
      toast("Code snippet copied");
      setTimeout(() => setCopiedSnippetId(null), 1800);
    } catch {
      toast("Could not copy snippet", "error");
    }
  };

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="py-12 sm:py-16 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <div className="space-y-8">
        {/* Section Header & Domain Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Engineering Case Studies &amp; Systems Builds
            </h2>
            <p className="text-sm text-muted max-w-[65ch]">
              Five research, production, and academic builds spanning Honours
              Thesis multi-agent AI, grounded RAG, 18-language verification, C++
              memory layout, and edge security—with full MDX case studies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Filter projects by domain"
              className="flex flex-wrap gap-1.5"
            >
              {FILTERS.map((opt) => {
                const active = filter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(opt)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-surface text-muted border-border hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleExpandAll}
              className="btn-secondary px-2.5 py-1.5 text-xs font-mono"
            >
              {allVisibleExpanded ? "Collapse all" : "Expand all specs"}
            </button>
          </div>
        </div>

        {/* Open Hairline-Divided Case Studies */}
        <div className="border-t border-border divide-y divide-border">
          {visibleProjects.map((project) => {
            const isExpanded = expandedIds.includes(project.id);
            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                tabIndex={-1}
                className="py-8 sm:py-10 space-y-5 scroll-mt-20 focus:outline-none"
              >
                {/* Header Row */}
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-mono text-xs font-semibold text-accent tabular-nums">
                      {project.number}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                      {project.title}
                    </h3>
                    <span className="text-xs sm:text-sm text-muted">
                      {project.subtitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <span className="font-mono text-[11px] text-subtle tabular-nums">
                      {project.year}
                    </span>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="human-link text-foreground inline-flex items-center gap-1.5 font-medium"
                      >
                        <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Source</span>
                        <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="human-link text-foreground inline-flex items-center gap-1.5 font-medium"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Main Content Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="space-y-3 max-w-[65ch]">
                      <p className="text-sm sm:text-[15px] text-foreground leading-relaxed">
                        {project.solution}
                      </p>
                      <p className="text-sm text-muted leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    {/* Tabular Specification Metrics Strip */}
                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-4 py-3 border-y border-border tabular-nums">
                        {project.metrics.map((m) => (
                          <div key={m.label} className="space-y-0.5">
                            <div className="text-[11px] text-subtle">
                              {m.label}
                            </div>
                            <div className="font-mono text-xs sm:text-sm font-semibold text-foreground truncate">
                              {m.value}
                            </div>
                            {m.detail && (
                              <div className="text-[11px] text-muted truncate">
                                {m.detail}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tags + Clean Disclosure Action */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-subtle text-foreground border border-border"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {project.caseStudySlug && (
                          <Link
                            href={`/projects/${project.caseStudySlug}/`}
                            className="btn-primary px-3 py-1.5 text-xs shrink-0"
                          >
                            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Read Case Study</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleExpand(project.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`spec-${project.id}`}
                          className="btn-secondary px-3 py-1.5 text-xs shrink-0"
                        >
                          <span>
                            {isExpanded
                              ? "Hide architecture & code"
                              : "Architecture, trade-offs & code"}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Visual / Diagram */}
                  <div className="lg:col-span-5">
                    <ProjectVisual project={project} />
                  </div>
                </div>

                {/* Expandable Engineering Spec Drawer */}
                {isExpanded && (
                  <div
                    id={`spec-${project.id}`}
                    className="pt-6 border-t border-border space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-foreground">
                          Execution Pipeline
                        </h4>
                        <ol className="space-y-1.5 text-xs text-muted leading-relaxed">
                          {project.architecture.pipeline.map((step, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span className="font-mono text-[11px] text-accent font-semibold tabular-nums shrink-0 mt-0.5">
                                0{i + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold text-foreground">
                          Key Engineering Decisions
                        </h4>
                        <ul className="space-y-1.5 text-xs text-muted leading-relaxed">
                          {project.architecture.keyDecisions.map((dec, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span
                                className="text-accent font-mono shrink-0"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              <span>{dec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {project.tradeoffs && project.tradeoffs.length > 0 && (
                      <div className="rounded-lg border border-border overflow-hidden">
                        <div className="px-4 py-2 border-b border-border bg-surface-subtle text-xs font-semibold text-foreground">
                          Architectural Trade-Offs
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <caption className="visually-hidden">
                              {project.title} architectural trade-offs and rejected alternatives
                            </caption>
                            <thead>
                              <tr className="border-b border-border text-[11px] text-subtle bg-surface">
                                <th scope="col" className="px-4 py-2 font-medium">
                                  Decision
                                </th>
                                <th scope="col" className="px-4 py-2 font-medium">
                                  Rationale
                                </th>
                                <th scope="col" className="px-4 py-2 font-medium">
                                  Alternative Rejected
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border bg-surface">
                              {project.tradeoffs.map((t, i) => (
                                <tr key={i} className="align-top">
                                  <td className="px-4 py-2.5 font-medium text-foreground">
                                    {t.decision}
                                  </td>
                                  <td className="px-4 py-2.5 text-muted leading-relaxed">
                                    {t.rationale}
                                  </td>
                                  <td className="px-4 py-2.5 font-mono text-[11px] text-subtle leading-relaxed">
                                    {t.alternativeConsidered}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {project.codeSnippet && (
                      <figure className="space-y-2">
                        <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-foreground">
                            {project.codeSnippet.title}
                          </span>
                          <div className="flex items-center gap-3 font-mono">
                            <span className="uppercase text-[11px] text-subtle">
                              {project.codeSnippet.language}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                copySnippet(
                                  project.id,
                                  project.codeSnippet?.code || ""
                                )
                              }
                              aria-label={`Copy ${project.codeSnippet.title} snippet`}
                              className="inline-flex items-center gap-1 text-muted hover:text-foreground transition-colors cursor-pointer"
                            >
                              {copiedSnippetId === project.id ? (
                                <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>
                                {copiedSnippetId === project.id ? "Copied" : "Copy"}
                              </span>
                            </button>
                          </div>
                        </figcaption>
                        <pre
                          role="region"
                          aria-label={`${project.title} ${project.codeSnippet.language} code snippet`}
                          tabIndex={0}
                          className="p-4 rounded-lg border font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto"
                          style={{
                            backgroundColor: "var(--code-bg)",
                            color: "var(--code-fg)",
                            borderColor: "var(--code-border)",
                          }}
                        >
                          <code>{project.codeSnippet.code}</code>
                        </pre>
                      </figure>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
