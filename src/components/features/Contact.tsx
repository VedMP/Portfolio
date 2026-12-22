"use client";

/**
 * @file Contact.tsx
 * @description Pure static direct contact coordinates, downloadable vCard (.vcf),
 * and one-click Cloudflare-routed email outreach (contact@vedpatel.ca) with
 * mailto action and clipboard copy confirmation.
 */

import { useState } from "react";
import {
  Mail,
  Copy,
  Check,
  FileText,
  Download,
  Phone,
  MapPin,
  UserCheck,
  ArrowUpRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { PERSONAL_INFO } from "@/core/data";
import { useToast } from "@/components/ui/Toast";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      toast("Copied contact@vedpatel.ca to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast("Failed to copy email", "error");
    }
  };

  const handleDownloadVCard = () => {
    const vCardData = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${PERSONAL_INFO.name}`,
      `TITLE:${PERSONAL_INFO.headline}`,
      `ORG:${PERSONAL_INFO.institution}`,
      `EMAIL;TYPE=INTERNET,PREF:${PERSONAL_INFO.email}`,
      `TEL;TYPE=CELL:${PERSONAL_INFO.phone}`,
      `URL:https://vedpatel.ca`,
      `NOTE:Honours CS student (${PERSONAL_INFO.gpa} GPA). 2027 New-Grad AI / ML & Software Engineering. Multi-Agent AI, RAG & C++.`,
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vCardData], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "Ved_Patel_Contact.vcf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast("Downloaded contact card (.vcf)");
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="py-12 sm:py-16 scroll-mt-20 focus:outline-none"
    >
      <div className="space-y-8">
        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Direct Contact &amp; 2027 New-Grad Inquiries
          </h2>
          <p className="text-sm text-muted max-w-[65ch] leading-relaxed">
            Graduating in April 2027 and actively seeking full-time 2027
            New-Grad AI / ML, Software Engineering, Backend, and Systems roles
            starting April / May 2027. Fast responses by email or LinkedIn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Open Hairline-Divided Coordinates & Documents */}
          <div className="lg:col-span-5 space-y-5 text-xs">
            <dl className="border-y border-border divide-y divide-border">
              <div className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <dt className="text-[11px] font-medium text-subtle">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-mono text-foreground hover:text-accent transition-colors truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </dd>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="p-1.5 rounded-md border border-border bg-surface text-muted hover:text-foreground hover:border-border-strong transition-colors cursor-pointer shrink-0"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copied ? (
                    <Check
                      className="w-3.5 h-3.5 text-accent"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="py-3 space-y-0.5">
                <dt className="text-[11px] font-medium text-subtle">Phone</dt>
                <dd>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex items-center gap-2 font-mono text-foreground hover:text-accent transition-colors tabular-nums"
                  >
                    <Phone
                      className="w-3.5 h-3.5 text-accent"
                      aria-hidden="true"
                    />
                    <span>{PERSONAL_INFO.phone}</span>
                  </a>
                </dd>
              </div>

              <div className="py-3 space-y-0.5">
                <dt className="text-[11px] font-medium text-subtle">
                  Location
                </dt>
                <dd className="flex items-center gap-2 text-muted">
                  <MapPin
                    className="w-3.5 h-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>{PERSONAL_INFO.location}</span>
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2">
              <a
                href={PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-3.5 py-2 justify-start text-xs"
              >
                <Download
                  className="w-3.5 h-3.5 text-accent"
                  aria-hidden="true"
                />
                <span>Download Resume (PDF)</span>
              </a>
              <a
                href={PERSONAL_INFO.transcriptPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-3.5 py-2 justify-start text-xs"
              >
                <FileText
                  className="w-3.5 h-3.5 text-accent"
                  aria-hidden="true"
                />
                <span>Official Transcript ({PERSONAL_INFO.gpa} GPA)</span>
              </a>
              <button
                type="button"
                onClick={handleDownloadVCard}
                className="btn-secondary px-3.5 py-2 justify-start text-xs"
              >
                <UserCheck
                  className="w-3.5 h-3.5 text-accent"
                  aria-hidden="true"
                />
                <span>Save Contact Card (.vcf)</span>
              </button>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md border border-border bg-surface text-muted hover:text-foreground hover:border-border-strong transition-colors"
                aria-label="GitHub (VedMP)"
                title="GitHub (VedMP)"
              >
                <GithubIcon className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={PERSONAL_INFO.socials.githubAcademic}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-2 rounded-md border border-border bg-surface text-muted hover:text-foreground hover:border-border-strong transition-colors font-mono text-[11px]"
              >
                Academic GH
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-md border border-border bg-surface text-muted hover:text-foreground hover:border-border-strong transition-colors"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2 rounded-md border border-border bg-surface text-muted hover:text-foreground hover:border-border-strong transition-colors"
                aria-label="Send direct email"
                title="Direct Email"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Direct Email Outreach Card */}
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-xl bg-surface border border-border space-y-6">
            <div className="space-y-1.5">
              <h3 className="text-lg font-semibold text-foreground">
                Reach Out Directly
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed max-w-[60ch]">
                The fastest way to reach me regarding 2027 New-Grad AI / ML,
                Software Engineering, Backend, or Systems roles is direct email.
              </p>
            </div>

            <div className="p-4 rounded-lg border border-border bg-surface-subtle space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-subtle">
                  Direct Email
                </span>
                <span className="font-mono text-[11px] text-subtle">
                  Cloudflare Email Routing
                </span>
              </div>

              <div className="font-mono text-base sm:text-lg font-semibold text-foreground break-all">
                {PERSONAL_INFO.email}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="btn-primary px-4 py-2 text-xs sm:text-[13px]"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Email me</span>
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-secondary px-4 py-2 text-xs sm:text-[13px]"
                >
                  {copied ? (
                    <Check
                      className="w-3.5 h-3.5 text-accent"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy
                      className="w-3.5 h-3.5 text-muted"
                      aria-hidden="true"
                    />
                  )}
                  <span>{copied ? "Copied!" : "Copy email"}</span>
                </button>
              </div>

              <span className="visually-hidden" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border text-xs">
              <div className="space-y-0.5">
                <dt className="text-[11px] font-medium text-subtle">
                  Target Start Window
                </dt>
                <dd className="font-mono text-foreground tabular-nums">
                  April / May 2027 (Full-Time New-Grad)
                </dd>
              </div>
              <div className="space-y-0.5">
                <dt className="text-[11px] font-medium text-subtle">
                  Prefer LinkedIn?
                </dt>
                <dd>
                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="human-link inline-flex items-center gap-1 font-medium text-foreground"
                  >
                    <span>linkedin.com/in/ved-patel-cs</span>
                    <ArrowUpRight
                      className="w-3 h-3 text-subtle"
                      aria-hidden="true"
                    />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
