"use client";

/**
 * @file Footer.tsx
 * @description Minimalist site footer exposing ATS print invocation, direct Resume/Transcript
 * PDF downloads, GitHub, and LinkedIn links. Excluded from @media print output.
 */

import { Printer, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/core/data";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-sm font-semibold tracking-tight text-foreground">
              {PERSONAL_INFO.name}
            </div>
            <div className="text-xs text-muted">
              {PERSONAL_INFO.degree} · {PERSONAL_INFO.institution} (
              <span className="font-mono tabular-nums">{PERSONAL_INFO.gpa}</span> GPA)
            </div>
            <div className="font-mono text-[11px] text-subtle tabular-nums">
              © 2026 {PERSONAL_INFO.name}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-foreground hover:text-accent transition-colors cursor-pointer font-medium"
              title="Print ATS-Friendly One-Page Resume"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print ATS Resume</span>
            </button>

            <span className="text-border-strong" aria-hidden="true">·</span>

            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-foreground hover:text-accent transition-colors font-medium"
            >
              <span>Resume PDF</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>

            <span className="text-border-strong" aria-hidden="true">·</span>

            <a
              href={PERSONAL_INFO.transcriptPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-foreground hover:text-accent transition-colors font-medium"
            >
              <span>Transcript</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>

            <span className="text-border-strong" aria-hidden="true">·</span>

            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors"
            >
              GitHub
            </a>

            <span className="text-border-strong" aria-hidden="true">·</span>

            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
