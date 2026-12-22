"use client";

/**
 * @file Hero.tsx
 * @description Above-the-fold Technical Monograph dossier combining identity, Spring 2027
 * New Grad availability, primary recruiter actions, and a framed Engineering & Academic
 * Specification ledger with direct deep links to verified coursework and project proofs.
 */

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy, Check, Download, FileText, Search } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { PERSONAL_INFO } from "@/core/data";
import { useToast } from "@/components/ui/Toast";

const SUMMARY_METRICS = [
  { label: "Cumulative GPA", value: "3.97 / 4.30", detail: "75 credits" },
  { label: "Systems Core", value: "6× A+", detail: "OS · Arch · DSA" },
  { label: "2027 New-Grad", value: "Apr 2027", detail: "AI / ML & SWE" },
];

const SPEC_ROWS = [
  {
    label: "Honours Thesis",
    value: "Multi-Agent AI for Code Comprehension",
    detail: "SEER Lab · Dr. Bradbury & Dr. Collins",
    href: "/projects/honours-thesis/",
  },
  {
    label: "Academic Standing",
    value: "4× President's List · Dean's List",
    detail: "Ontario Tech University · Honours B.Sc. CS",
    href: "#skills",
  },
  {
    label: "Core Systems (A+)",
    value: "Systems Prog. · Architecture · DSA",
    detail: "CSCI 3310U · 2050U · 2010U · 2040U · 2020U · 2000U",
    href: "#skills",
  },
  {
    label: "Applied AI Stack",
    value: "IBM watsonx.ai · ChromaDB · LangChain",
    detail: "Grounded RAG + 2-Agent Teacher–TA Verification",
    href: "#project-smart-document-assistant",
    projectId: "smart-document-assistant",
  },
  {
    label: "Systems & Edge",
    value: "C++17/20 · Python Flask · Next.js 16",
    detail: "Contiguous Memory Layout · Cloudflare V8 Isolates",
    href: "#project-ea-sports-simulation",
    projectId: "ea-sports-simulation",
  },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      toast("Email copied to clipboard");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast("Could not copy email", "error");
    }
  };

  const handleSpecLinkClick = (projectId?: string) => {
    if (projectId) {
      window.dispatchEvent(
        new CustomEvent("portfolio:select-project", { detail: { projectId } })
      );
    }
  };

  return (
    <section
      id="overview"
      tabIndex={-1}
      className="pb-12 sm:pb-16 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left 7 Columns: Identity, Thesis, and Primary Recruiter Actions */}
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs sm:text-[13px] text-muted">
            {PERSONAL_INFO.institution} · {PERSONAL_INFO.degree} · Class of{" "}
            {PERSONAL_INFO.graduation}
          </p>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.08] text-foreground">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-base sm:text-lg font-medium text-accent">
              {PERSONAL_INFO.availability}
            </p>
          </div>

          <div className="space-y-3.5 max-w-[65ch]">
            <p className="text-base sm:text-[17px] text-foreground leading-relaxed">
              {PERSONAL_INFO.subheadline}
            </p>
            <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
              {PERSONAL_INFO.bioDetail}
            </p>
          </div>

          {/* Primary Recruiter Action Bar */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 py-2 text-xs sm:text-[13px]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.transcriptPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-3.5 py-2 text-xs sm:text-[13px]"
            >
              <FileText className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              <span>Transcript ({PERSONAL_INFO.gpa} GPA)</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="btn-secondary px-3.5 py-2 text-xs sm:text-[13px]"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              )}
              <span>{copied ? "Copied Email" : "Copy Email"}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("portfolio:open-command"))
              }
              className="btn-secondary px-3 py-2 text-xs sm:text-[13px]"
            >
              <Search className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
              <span>Quick Jump</span>
              <kbd className="font-mono text-[10px] px-1 rounded bg-surface-subtle border border-border text-subtle">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Direct Profile Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-muted">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="human-link inline-flex items-center gap-1.5 font-medium text-foreground"
            >
              <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub (@VedMP)</span>
              <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.socials.githubAcademic}
              target="_blank"
              rel="noopener noreferrer"
              className="human-link inline-flex items-center gap-1.5"
            >
              <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Academic (@VedPatel169)</span>
              <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="human-link inline-flex items-center gap-1.5 font-medium text-foreground"
            >
              <LinkedinIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-subtle" aria-hidden="true" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-1 text-accent hover:underline font-medium"
            >
              <span>Inspect 5 builds &amp; 3 case studies ↓</span>
            </a>
          </div>
        </div>

        {/* Right 5 Columns: Technical Monograph Specification Ledger */}
        <aside
          aria-label="At-a-glance engineering specifications"
          className="lg:col-span-5 rounded-xl border border-border bg-surface overflow-hidden"
        >
          <div className="px-4 py-2.5 border-b border-border bg-surface-subtle flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">
              Engineering &amp; Academic Specification
            </span>
            <span className="font-mono text-[11px] text-accent tabular-nums">
              {PERSONAL_INFO.shortLocation}
            </span>
          </div>

          <div className="grid grid-cols-3 divide-x divide-border border-b border-border bg-background/50 tabular-nums">
            {SUMMARY_METRICS.map((m) => (
              <div key={m.label} className="px-3 py-2.5 space-y-0.5">
                <div className="text-[11px] text-subtle truncate">{m.label}</div>
                <div className="font-mono text-xs sm:text-[13px] font-semibold text-foreground truncate">
                  {m.value}
                </div>
                <div className="text-[10px] text-muted truncate">{m.detail}</div>
              </div>
            ))}
          </div>

          <dl className="divide-y divide-border text-xs">
            {SPEC_ROWS.map((row) => {
              const rowContent = (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[11px] font-medium text-subtle">
                      {row.label}
                    </dt>
                    <ArrowUpRight
                      className="w-3 h-3 text-subtle opacity-70 group-hover:text-accent group-hover:opacity-100 transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <dd className="font-medium text-foreground tabular-nums mt-0.5">
                    {row.value}
                  </dd>
                  <dd className="font-mono text-[11px] text-muted mt-0.5">
                    {row.detail}
                  </dd>
                </>
              );

              return (
                <div key={row.label}>
                  {row.href.startsWith("/") ? (
                    <Link
                      href={row.href}
                      className="group block px-4 py-3 hover:bg-surface-subtle/60 transition-colors"
                    >
                      {rowContent}
                    </Link>
                  ) : (
                    <a
                      href={row.href}
                      onClick={() => handleSpecLinkClick(row.projectId)}
                      className="group block px-4 py-3 hover:bg-surface-subtle/60 transition-colors"
                    >
                      {rowContent}
                    </a>
                  )}
                </div>
              );
            })}
          </dl>
        </aside>
      </div>
    </section>
  );
}
