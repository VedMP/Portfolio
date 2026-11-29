"use client";

/**
 * @file Experience.tsx
 * @description Hairline-divided timeline of verified academics at Ontario Tech University,
 * HackHive 2026 hackathon sprint, Electronic Arts C++ job simulation, and IBM certificate.
 */

import { ArrowUpRight, Award } from "lucide-react";
import { EXPERIENCES, CERTIFICATES } from "@/core/data";

export default function Experience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="py-12 sm:py-16 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <div className="space-y-8">
        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Academics, Hackathons &amp; Engineering Simulations
          </h2>
          <p className="text-sm text-muted max-w-[65ch]">
            Academic credentials at Ontario Tech University alongside timed
            hackathon sprints and engineering simulations.
          </p>
        </div>

        {/* Open Hairline-Divided Timeline */}
        <div className="border-y border-border divide-y divide-border">
          {EXPERIENCES.map((item) => (
            <article
              key={item.id}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
            >
              {/* Left Column: Institution & Period */}
              <div className="md:col-span-4 space-y-1.5">
                <a
                  href={item.institutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-sm sm:text-base text-foreground hover:text-accent transition-colors inline-flex items-center gap-1"
                >
                  <span>{item.institution}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-subtle" aria-hidden="true" />
                </a>

                <div className="font-mono text-xs text-muted tabular-nums">
                  {item.period}
                </div>
                <div className="text-xs text-subtle">{item.location}</div>

                {item.metrics && (
                  <div className="inline-block mt-1.5 px-2.5 py-0.5 rounded bg-surface-subtle border border-border font-mono text-[11px] font-medium text-foreground tabular-nums">
                    {item.metrics}
                  </div>
                )}
              </div>

              {/* Right Column: Role, Highlights & Stack */}
              <div className="md:col-span-8 space-y-3">
                <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                  {item.title}
                </h3>

                <ul className="space-y-2 text-sm text-muted leading-relaxed">
                  {item.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="text-accent font-mono text-xs mt-1 shrink-0"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-subtle text-foreground border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Certificate Line */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-start sm:items-center gap-3">
            <Award className="w-4 h-4 text-accent shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <div>
              {CERTIFICATES.map((cert) => (
                <div
                  key={cert.title}
                  className="text-sm font-medium text-foreground"
                >
                  {cert.title}{" "}
                  <span className="font-mono text-xs font-normal text-muted tabular-nums">
                    ({cert.issuer} · {cert.year})
                  </span>
                </div>
              ))}
            </div>
          </div>
          <a
            href="#project-smart-document-assistant"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("portfolio:select-project", {
                  detail: { projectId: "smart-document-assistant" },
                })
              )
            }
            className="text-xs font-medium text-accent hover:underline shrink-0"
          >
            View Capstone Build ↓
          </a>
        </div>
      </div>
    </section>
  );
}
