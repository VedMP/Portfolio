"use client";

/**
 * @file Contact.tsx
 * @description Minimal borderless direct contact section for the standalone /contact/
 * route featuring contact@vedpatel.ca (mailto + one-click copy) and recruiter links.
 */

import { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/core/data";
import { useToast } from "@/components/ui/Toast";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      toast(`Copied ${PERSONAL_INFO.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast("Could not copy email", "error");
    }
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="py-6 sm:py-8 border-b border-border space-y-6"
    >
      <div className="space-y-2">
        <h1
          id="contact-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
        >
          Contact
        </h1>
        <p className="text-sm sm:text-[15px] text-muted max-w-[60ch] leading-relaxed">
          Graduating April 2027 and seeking full-time 2027 New-Grad AI / ML and
          Software Engineering roles starting April / May 2027.
        </p>
      </div>

      <div className="space-y-4">
        <div className="font-mono text-base sm:text-lg font-medium text-foreground">
          {PERSONAL_INFO.email}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="btn-primary px-4 py-2 text-xs sm:text-[13px] whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Email me</span>
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="btn-secondary px-4 py-2 text-xs sm:text-[13px] whitespace-nowrap"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
            )}
            <span>{copied ? "Copied!" : "Copy email"}</span>
          </button>

          <span className="visually-hidden" aria-live="polite">
            {copied ? "Email address copied to clipboard." : ""}
          </span>
        </div>
      </div>

      <div className="pt-4 border-t border-border flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px]">
        <a
          href={PERSONAL_INFO.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-foreground hover:text-accent transition-colors"
        >
          <span>Resume PDF</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-subtle" aria-hidden="true" />
        </a>
        <a
          href={PERSONAL_INFO.transcriptPath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-foreground hover:text-accent transition-colors"
        >
          <span>Transcript ({PERSONAL_INFO.gpa} GPA)</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-subtle" aria-hidden="true" />
        </a>
        <a
          href={PERSONAL_INFO.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-muted hover:text-foreground transition-colors"
        >
          <span>GitHub</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-subtle" aria-hidden="true" />
        </a>
        <a
          href={PERSONAL_INFO.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-muted hover:text-foreground transition-colors"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-subtle" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
