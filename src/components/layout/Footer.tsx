/**
 * @file Footer.tsx
 * @description Collapsed Contact + Footer in a single clean borderless band:
 * direct mailto + one-click copy for contact@vedpatel.ca, Resume/Transcript/GitHub/LinkedIn,
 * and ATS print invocation in a clean borderless band.
 */

import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/core/data";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import PrintResumeButton from "@/components/ui/PrintResumeButton";

export default function Footer() {
  return (
    <footer
      id="contact"
      tabIndex={-1}
      className="w-full no-print scroll-mt-20 focus:outline-none"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">
              Open to 2027 New-Grad AI / ML &amp; Software Engineering roles.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="font-mono text-sm sm:text-[15px] font-medium text-accent hover:underline underline-offset-4"
              >
                {PERSONAL_INFO.email}
              </a>
              <CopyEmailButton
                label="Copy"
                copiedLabel="Copied!"
                ariaLabel={`Copy ${PERSONAL_INFO.email} to clipboard`}
                copiedAriaLabel="Email copied to clipboard"
                className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-foreground transition-colors cursor-pointer touch-manipulation"
                iconClassName="w-3 h-3"
                copiedIconClassName="w-3 h-3 text-accent"
              />
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <a
                href={PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-foreground hover:text-accent transition-colors"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.transcriptPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-foreground hover:text-accent transition-colors"
              >
                <span>Transcript</span>
                <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-muted hover:text-foreground transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-muted hover:text-foreground transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
              </a>
              <PrintResumeButton />
            </div>
            <div className="font-mono text-[11px] text-subtle tabular-nums">
              © 2026 {PERSONAL_INFO.name} · {PERSONAL_INFO.shortLocation}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
