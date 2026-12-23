"use client";

/**
 * @file Hero.tsx
 * @description Minimal Swiss-editorial hero with one heading, one concise two-line
 * summary targeting 2027 New-Grad AI / ML & Software Engineering roles, and two
 * non-wrapping actions (Resume PDF + copyable contact@vedpatel.ca).
 */

import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { PERSONAL_INFO } from "@/core/data";
import { useToast } from "@/components/ui/Toast";

export default function Hero() {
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
      id="overview"
      tabIndex={-1}
      className="pt-2 pb-10 sm:pb-12 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <h1 className="text-3xl sm:text-[2.5rem] font-semibold tracking-[-0.03em] leading-[1.08] text-foreground">
        {PERSONAL_INFO.name}
      </h1>

      <p className="mt-3 max-w-[60ch] text-[15px] sm:text-base text-muted leading-relaxed">
        Honours CS student &amp; SEER Lab thesis researcher at Ontario Tech
        (3.97 / 4.30 GPA), targeting{" "}
        <span className="text-foreground font-medium">
          2027 New-Grad AI / ML &amp; Software Engineering
        </span>{" "}
        roles.
      </p>

      <div className="mt-6 flex items-center gap-2.5">
        <a
          href={PERSONAL_INFO.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-3.5 py-2 text-xs sm:text-[13px] whitespace-nowrap shrink-0"
        >
          <span>Resume PDF</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={copyEmail}
          aria-label={
            copied
              ? "Email copied to clipboard"
              : `Copy ${PERSONAL_INFO.email} to clipboard`
          }
          className="btn-secondary px-3 sm:px-3.5 py-2 text-xs sm:text-[13px] font-mono whitespace-nowrap shrink-0"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
          ) : (
            <Copy className="w-3.5 h-3.5 text-muted shrink-0" aria-hidden="true" />
          )}
          <span>{copied ? "Copied!" : PERSONAL_INFO.email}</span>
        </button>

        <span className="visually-hidden" aria-live="polite">
          {copied ? "Email address copied to clipboard." : ""}
        </span>
      </div>
    </section>
  );
}
