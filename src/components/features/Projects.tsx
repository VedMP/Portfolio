/**
 * @file Projects.tsx
 * @description Hairline-divided 2-column rows (40% copy / 60% responsive aspect-[16/10]
 * visual slot) presenting the 3 flagship builds with inline muted stack metadata and
 * identical Case Study + GitHub links. Deep architecture specs live on /projects/[slug]/.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/core/data";
import type { Project } from "@/core/types";

const THESIS_STAGES = [
  { num: "01", title: "Structural Indexer", detail: "AST & call-graph grounding" },
  { num: "02", title: "Invariant Analyst", detail: "Control-flow & failure edges" },
  { num: "03", title: "Scaffolding Agent", detail: "Active mental-model prompts" },
  { num: "04", title: "Verification Auditor", detail: "Symbol-grounded code audit" },
] as const;

function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} application screenshot`}
        fill
        priority={project.number === "02"}
        sizes="(max-width: 1024px) 100vw, 580px"
        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
      />
    );
  }

  return (
    <div className="h-full w-full bg-surface p-3.5 sm:p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 pb-2 sm:pb-3 border-b border-border font-mono text-[10px] sm:text-[11px]">
        <span className="font-medium text-foreground truncate">
          SEER Lab · Multi-Agent Loop
        </span>
        <span className="text-subtle shrink-0">Ontario Tech</span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:gap-3 my-auto py-2 sm:py-3">
        {THESIS_STAGES.map((stage) => (
          <div
            key={stage.num}
            className="rounded-md border border-border bg-surface-subtle/60 px-2.5 py-2 sm:px-3.5 sm:py-3"
          >
            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-accent tabular-nums">
                {stage.num}
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-foreground truncate">
                {stage.title}
              </span>
            </div>
            <p className="mt-0.5 sm:mt-1 font-mono text-[10px] sm:text-[11px] text-subtle truncate">
              {stage.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 sm:pt-3 border-t border-border font-mono text-[10px] sm:text-[11px] text-subtle">
        <span className="truncate">AST → Invariants → Checkpoint → Audit</span>
        <span className="shrink-0 text-foreground">Honours Thesis</span>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      className="py-10 sm:py-12 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground mb-5">
        Selected Projects
      </h2>

      <div className="border-t border-border divide-y divide-border">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            tabIndex={-1}
            className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6 lg:gap-10 items-start scroll-mt-20 focus:outline-none"
          >
            {/* Left 40%: Copy, inline muted stack text, aligned links */}
            <div className="flex flex-col justify-between h-full space-y-4">
              <div>
                <div className="flex items-baseline justify-between gap-2 font-mono text-xs text-subtle tabular-nums">
                  <span>{project.number}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-1.5 text-lg sm:text-xl font-semibold tracking-tight text-foreground leading-snug">
                  <Link
                    href={`/projects/${project.caseStudySlug}/`}
                    className="hover:text-accent transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-0.5 text-xs text-subtle">{project.subtitle}</p>

                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="space-y-3 pt-1">
                <p className="font-mono text-xs text-subtle leading-relaxed">
                  {project.tags.join(" · ")}
                </p>

                <div className="flex items-center gap-5 text-xs sm:text-[13px] font-medium">
                  <Link
                    href={`/projects/${project.caseStudySlug}/`}
                    className="inline-flex items-center gap-1 text-foreground hover:text-accent transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-subtle" aria-hidden="true" />
                  </Link>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-muted hover:text-foreground transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-subtle" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right 60%: Responsive aspect-[16/10] visual slot */}
            <Link
              href={`/projects/${project.caseStudySlug}/`}
              aria-label={`Read ${project.title} case study`}
              className="group block relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-surface-subtle transition-colors hover:border-border-strong"
            >
              <ProjectVisual project={project} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
