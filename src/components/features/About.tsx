"use client";

/**
 * @file About.tsx
 * @description Background narrative, verified Ontario Tech academic standing caption,
 * and portrait section highlighting systems-first and verifiable applied AI engineering.
 */

import Image from "next/image";
import { PERSONAL_INFO } from "@/core/data";

export default function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="py-12 sm:py-16 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <div className="space-y-8">
        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            About {PERSONAL_INFO.name}
          </h2>
          <p className="text-sm text-muted max-w-[65ch]">
            {PERSONAL_INFO.degree} · {PERSONAL_INFO.institution} (Class of{" "}
            {PERSONAL_INFO.graduation})
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Portrait & Academic Caption */}
          <div className="md:col-span-4 space-y-3">
            <div className="relative aspect-4/5 w-full max-w-[280px] rounded-lg overflow-hidden border border-border bg-surface-subtle">
              <Image
                src="/ProfilePhoto.JPG"
                alt={`${PERSONAL_INFO.name} portrait`}
                fill
                sizes="280px"
                className="object-cover object-top"
              />
            </div>

            <div className="pt-2 space-y-1 text-xs max-w-[280px]">
              <div className="font-semibold text-foreground tabular-nums">
                {PERSONAL_INFO.gpa} GPA · 75 Credits
              </div>
              <div className="text-muted">{PERSONAL_INFO.academicStanding}</div>
              <div className="font-mono text-[11px] text-subtle">
                {PERSONAL_INFO.shortLocation} · Grad {PERSONAL_INFO.graduation}
              </div>
            </div>
          </div>

          {/* Distinct Human-Voiced Narrative */}
          <div className="md:col-span-8 space-y-6">
            <div className="space-y-4 text-sm sm:text-[15px] text-muted leading-relaxed max-w-[65ch]">
              <p className="text-foreground">
                I learn best by working from first principles upward—starting
                with how memory, data structures, and operating-system processes
                behave under the hood before layering frameworks on top.
              </p>
              <p>
                That same habit shapes how I approach applied AI. Instead of
                trusting ungrounded single-shot completions, I constrain models
                with verifiable document provenance (as in my IBM watsonx.ai
                + ChromaDB RAG build) or separate generation from evaluation
                through secondary auditor loops (as in Polyglot Tutor).
              </p>
              <p>
                Finishing my Honours B.Sc. in April 2027, I am looking to join
                a full-time New Grad engineering team in Spring 2027 where clean
                architecture, measurable performance, and ownership from design
                through deployment matter.
              </p>
            </div>

            <div className="pt-5 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-foreground">
                  Systems &amp; Low-Level Engineering
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  C++ value-type layouts and cache locality, Python backend
                  interfaces, SQL schemas, and lightweight edge runtimes built
                  without unnecessary client weight.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-foreground">
                  Verifiable AI &amp; Web Craft
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  Semantic retrieval pipelines, provider-agnostic orchestration
                  layers, strict HTTP security boundaries, and accessible
                  interfaces backed by clean TypeScript contracts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
