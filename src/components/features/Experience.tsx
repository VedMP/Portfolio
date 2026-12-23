/**
 * @file Experience.tsx
 * @description Crisp hairline-divided experience rows (SEER Lab thesis research,
 * HackHive 2026, demoted 1-line EA Sports Forage simulation) paired with an inline
 * Education summary (3.97 / 4.30 GPA, President's/Dean's List, IBM Certificate).
 */

import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO, EXPERIENCES, CERTIFICATES } from "@/core/data";

export default function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="py-10 sm:py-12 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground mb-5">
        Experience &amp; Education
      </h2>

      <div className="border-t border-border divide-y divide-border">
        {EXPERIENCES.map((item) =>
          item.compact ? (
            <div
              key={item.id}
              className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-8 items-baseline"
            >
              <div className="font-mono text-xs text-subtle tabular-nums">
                {item.period}
              </div>
              <p className="text-xs sm:text-sm text-muted">
                <a
                  href={item.institutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground hover:text-accent transition-colors"
                >
                  {item.institution}
                </a>
                {" — "}
                {item.title} ({item.summary.replace(/\.$/, "")}).
              </p>
            </div>
          ) : (
            <article
              key={item.id}
              className="py-5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-8 items-baseline"
            >
              <div className="font-mono text-xs text-subtle tabular-nums">
                {item.period}
              </div>

              <div>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <h3 className="text-sm sm:text-[15px] font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <span className="text-subtle" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={item.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-xs sm:text-sm text-muted hover:text-accent transition-colors"
                  >
                    <span>{item.institution}</span>
                    <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
                  </a>
                </div>

                <p className="mt-1.5 text-sm text-muted leading-relaxed max-w-[65ch]">
                  {item.summary}
                </p>
              </div>
            </article>
          )
        )}

        {/* Inline Education Summary Row */}
        <article className="py-5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-8 items-baseline">
          <div className="font-mono text-xs text-subtle tabular-nums">
            2023 – Apr 2027
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div>
                <h3 className="inline text-sm sm:text-[15px] font-semibold text-foreground">
                  {PERSONAL_INFO.institution}
                </h3>
                <span className="text-sm text-muted">
                  {" — "}
                  {PERSONAL_INFO.degree}
                </span>
              </div>
              <div className="flex items-baseline gap-3 shrink-0">
                <span className="font-mono text-xs font-medium text-foreground tabular-nums">
                  {PERSONAL_INFO.gpa} GPA
                </span>
                <a
                  href={PERSONAL_INFO.transcriptPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-xs text-foreground hover:text-accent font-medium transition-colors"
                >
                  <span>Transcript</span>
                  <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs sm:text-sm text-muted">
              <span>{PERSONAL_INFO.academicStanding}</span>
              {CERTIFICATES[0] && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {CERTIFICATES[0].title} ({CERTIFICATES[0].year})
                  </span>
                </>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
