"use client";

/**
 * @file Contact.tsx
 * @description Direct contact coordinates, downloadable vCard (.vcf), and hardened
 * 2027 New-Grad inquiry form backed by Cloudflare Pages Function (/api/contact) with
 * Cloudflare Turnstile verification and native Cloudflare Email Routing (`cloudflare:email`). Enforces post-interaction
 * validation (:user-invalid + aria-invalid), honeypot filtering, and a 1-click pre-filled
 * mailto fallback whenever verification or delivery is unavailable.
 */

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import {
  Mail,
  Send,
  Copy,
  Check,
  FileText,
  Download,
  Phone,
  MapPin,
  UserCheck,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { PERSONAL_INFO } from "@/core/data";
import { ContactSubmissionPayload } from "@/core/types";
import { useToast } from "@/components/ui/Toast";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

type FieldName = "name" | "email" | "message";

const EMAIL_PATTERN =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";
const TURNSTILE_SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function validateField(field: FieldName, value: string): string | null {
  const trimmed = value.trim();
  if (field === "name") {
    if (trimmed.length < 2 || trimmed.length > 100) {
      return "Enter your name (2 to 100 characters).";
    }
  } else if (field === "email") {
    if (!trimmed || trimmed.length > 254 || !EMAIL_PATTERN.test(trimmed)) {
      return "Enter an email address in the format name@organization.com.";
    }
  } else if (field === "message") {
    if (trimmed.length < 10 || trimmed.length > 4000) {
      return "Enter a message between 10 and 4,000 characters.";
    }
  }
  return null;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState<ContactSubmissionPayload>({
    name: "",
    email: "",
    message: "",
    honeypot: "",
  });
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileLoadError, setTurnstileLoadError] = useState(false);

  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const { resolvedTheme } = useTheme();
  const { toast } = useToast();

  const turnstileTheme: "light" | "dark" =
    resolvedTheme === "dark" ? "dark" : "light";

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;

    let cancelled = false;

    const mountWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !window.turnstile) {
        return;
      }
      if (widgetIdRef.current) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore stale widget handle
        }
        widgetIdRef.current = null;
        queueMicrotask(() => {
          if (!cancelled) {
            setTurnstileToken("");
          }
        });
      }

      widgetIdRef.current = window.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: TURNSTILE_SITE_KEY,
          theme: turnstileTheme,
          callback: (token: string) => {
            if (!cancelled) {
              setTurnstileToken(token);
              setTurnstileLoadError(false);
            }
          },
          "expired-callback": () => {
            if (!cancelled) {
              setTurnstileToken("");
            }
          },
          "error-callback": () => {
            if (!cancelled) {
              setTurnstileToken("");
              setTurnstileLoadError(true);
            }
          },
        }
      );
    };

    if (window.turnstile) {
      mountWidget();
    } else {
      let script = document.querySelector<HTMLScriptElement>(
        `script[src="${TURNSTILE_SCRIPT_SRC}"]`
      );
      if (!script) {
        script = document.createElement("script");
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      const handleLoad = () => mountWidget();
      const handleError = () => {
        script?.remove();
        if (!cancelled) {
          setTurnstileLoadError(true);
        }
      };

      script.addEventListener("load", handleLoad);
      script.addEventListener("error", handleError);

      return () => {
        cancelled = true;
        script?.removeEventListener("load", handleLoad);
        script?.removeEventListener("error", handleError);
        if (widgetIdRef.current && window.turnstile) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Ignore cleanup failure
          }
          widgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // Ignore cleanup failure
        }
        widgetIdRef.current = null;
      }
    };
  }, [turnstileTheme]);

  const nameError =
    touched.name || submitAttempted
      ? validateField("name", formData.name)
      : null;
  const emailError =
    touched.email || submitAttempted
      ? validateField("email", formData.email)
      : null;
  const messageError =
    touched.message || submitAttempted
      ? validateField("message", formData.message)
      : null;

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `2027 New-Grad Inquiry — ${formData.name.trim() || "Portfolio Contact"}`
    );
    const body = encodeURIComponent(
      `${formData.message.trim()}\n\n— ${formData.name.trim()}${formData.email.trim() ? ` (${formData.email.trim()})` : ""}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      toast("Email copied to clipboard");
      setTimeout(() => setCopied(false), 1800);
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

  const resetTurnstile = () => {
    setTurnstileToken("");
    if (widgetIdRef.current && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignore reset failure if widget unmounted
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const nErr = validateField("name", formData.name);
    const eErr = validateField("email", formData.email);
    const mErr = validateField("message", formData.message);

    if (nErr || eErr || mErr) {
      const firstId = nErr
        ? "contact-name"
        : eErr
          ? "contact-email"
          : "contact-message";
      document.getElementById(firstId)?.focus();
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setSubmitStatus("error");
      setErrorMessage(
        "Please complete the Cloudflare security check above before sending, or open a pre-filled email draft below."
      );
      turnstileContainerRef.current?.focus();
      return;
    }

    if (!TURNSTILE_SITE_KEY) {
      setSubmitStatus("error");
      setErrorMessage(
        "Direct form delivery is not enabled in this static preview — use the pre-filled email button below so your note isn't lost."
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          turnstileToken,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };

      if (res.ok && data.success) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "", honeypot: "" });
        setTouched({ name: false, email: false, message: false });
        setSubmitAttempted(false);
        toast("Message delivered to Ved Patel");
      } else {
        setSubmitStatus("error");
        setErrorMessage(
          data.error ||
            "Unable to deliver message right now. Use the pre-filled email button below to contact Ved directly."
        );
      }
    } catch {
      setSubmitStatus("error");
      setErrorMessage(
        "Edge API unreachable right now — open a pre-filled email draft below so your note isn't lost."
      );
    } finally {
      resetTurnstile();
      setIsSubmitting(false);
    }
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
                    <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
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
                    <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    <span>{PERSONAL_INFO.phone}</span>
                  </a>
                </dd>
              </div>

              <div className="py-3 space-y-0.5">
                <dt className="text-[11px] font-medium text-subtle">
                  Location
                </dt>
                <dd className="flex items-center gap-2 text-muted">
                  <MapPin className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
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
                <Download className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
              <a
                href={PERSONAL_INFO.transcriptPath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-3.5 py-2 justify-start text-xs"
              >
                <FileText className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Official Transcript ({PERSONAL_INFO.gpa} GPA)</span>
              </a>
              <button
                type="button"
                onClick={handleDownloadVCard}
                className="btn-secondary px-3.5 py-2 justify-start text-xs"
              >
                <UserCheck className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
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

          {/* Right: Interactive Message Form */}
          <div className="lg:col-span-7 p-5 sm:p-6 rounded-xl bg-surface border border-border">
            <h3
              id="contact-form-heading"
              className="text-lg font-semibold text-foreground"
            >
              Send a Direct Note
            </h3>
            <p className="text-xs text-muted mt-1 mb-5">
              Direct inquiry for full-time 2027 New-Grad AI / ML &amp; Software
              Engineering roles. All fields are required.
            </p>

            <form
              action="/api/contact"
              method="POST"
              onSubmit={handleSubmit}
              aria-labelledby="contact-form-heading"
              noValidate
              className="space-y-4"
            >
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-fax">Fax</label>
                <input
                  id="company-fax"
                  name="fax"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) =>
                    setFormData({ ...formData, honeypot: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-foreground"
                  >
                    Your Name <span aria-hidden="true">*</span>
                  </label>
                  <span
                    id="name-hint"
                    className="block text-[11px] text-subtle mt-0.5 mb-1.5"
                  >
                    2–100 characters
                  </span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    enterKeyHint="next"
                    aria-invalid={nameError ? "true" : "false"}
                    aria-describedby={
                      nameError ? "name-hint name-error" : "name-hint"
                    }
                    placeholder="Your full name…"
                    value={formData.name}
                    onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className={`field-control w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-base sm:text-sm focus:border-accent transition-colors ${
                      nameError ? "user-invalid-fallback" : ""
                    }`}
                  />
                  {nameError && (
                    <p
                      id="name-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: {nameError}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-foreground"
                  >
                    Work Email <span aria-hidden="true">*</span>
                  </label>
                  <span
                    id="email-hint"
                    className="block text-[11px] text-subtle mt-0.5 mb-1.5"
                  >
                    Format: name@organization.com
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="none"
                    required
                    maxLength={254}
                    autoComplete="email"
                    enterKeyHint="next"
                    aria-invalid={emailError ? "true" : "false"}
                    aria-describedby={
                      emailError ? "email-hint email-error" : "email-hint"
                    }
                    placeholder="name@organization.com…"
                    value={formData.email}
                    onBlur={() =>
                      setTouched((prev) => ({ ...prev, email: true }))
                    }
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className={`field-control w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-base sm:text-sm focus:border-accent transition-colors ${
                      emailError ? "user-invalid-fallback" : ""
                    }`}
                  />
                  {emailError && (
                    <p
                      id="email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: {emailError}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-foreground"
                >
                  Message <span aria-hidden="true">*</span>
                </label>
                <span
                  id="message-hint"
                  className="block text-[11px] text-subtle mt-0.5 mb-1.5"
                >
                  10–4,000 characters · Include role details or interview availability
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={4000}
                  rows={5}
                  aria-invalid={messageError ? "true" : "false"}
                  aria-describedby={
                    messageError ? "message-hint message-error" : "message-hint"
                  }
                  placeholder="Hi Ved — reaching out regarding a 2027 New-Grad AI / ML or Software Engineering role starting in Spring 2027…"
                  value={formData.message}
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, message: true }))
                  }
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className={`field-control w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-base sm:text-sm focus:border-accent transition-colors resize-y ${
                    messageError ? "user-invalid-fallback" : ""
                  }`}
                />
                {messageError && (
                  <p
                    id="message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Error: {messageError}</span>
                  </p>
                )}
              </div>

              {/* Cloudflare Turnstile Verification Slot */}
              {TURNSTILE_SITE_KEY ? (
                <div className="space-y-1.5">
                  <div
                    ref={turnstileContainerRef}
                    tabIndex={-1}
                    aria-label="Cloudflare Turnstile human verification"
                    className="min-h-[65px] focus:outline-none"
                  />
                  {turnstileLoadError && (
                    <p className="text-xs text-muted flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-red-600 dark:text-red-400 shrink-0" aria-hidden="true" />
                      <span>
                        Security widget could not load (e.g., strict network filter). You can send your note directly via{" "}
                        <a href={buildMailtoHref()} className="text-accent underline">
                          pre-filled email
                        </a>
                        .
                      </span>
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-[11px] text-subtle flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-muted shrink-0" aria-hidden="true" />
                  <span>
                    Turnstile key not configured in this preview build. Prefer email?{" "}
                    <a href={buildMailtoHref()} className="text-accent hover:underline">
                      Open a pre-filled draft
                    </a>
                    .
                  </span>
                </p>
              )}

              <div aria-live="polite">
                {submitStatus === "success" && (
                  <div
                    role="status"
                    className="p-3.5 rounded-lg bg-accent-soft border border-accent font-mono text-xs text-foreground"
                  >
                    Message delivered directly to Ved Patel. Thank you — I will
                    respond shortly.
                  </div>
                )}

                {submitStatus === "error" && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/40 text-xs text-foreground space-y-2.5"
                  >
                    <p className="font-mono">{errorMessage}</p>
                    <a
                      href={buildMailtoHref()}
                      className="btn-secondary px-3 py-1.5 text-xs inline-flex"
                    >
                      <Mail className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span>Open Pre-Filled Email Draft</span>
                      <ExternalLink className="w-3 h-3 text-muted" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-2.5 px-4 text-xs disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span>Sending…</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
