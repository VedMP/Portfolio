"use client";

/**
 * @file Navbar.tsx
 * @description Sticky top navigation bar with IntersectionObserver scrollspy, sub-route
 * active-link state, visible Command Palette (⌘K) trigger, WCAG AAA AccessibilityMenu,
 * light/dark theme switch, and responsive mobile drawer.
 */

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  Copy,
  Check,
  FileText,
  Search,
} from "lucide-react";
import { useTheme } from "next-themes";
import { PERSONAL_INFO } from "@/core/data";
import { useToast } from "@/components/ui/Toast";
import AccessibilityMenu from "@/components/ui/AccessibilityMenu";

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const NAV_LINKS = [
  { id: "projects", name: "Projects", href: "/#projects" },
  { id: "architecture", name: "Architecture", href: "/#architecture" },
  { id: "experience", name: "Experience", href: "/#experience" },
  { id: "skills", name: "Coursework", href: "/#skills" },
  { id: "about", name: "About", href: "/#about" },
  { id: "contact", name: "Contact", href: "/#contact" },
];

export default function Navbar({
  onOpenCommandMenu,
}: {
  onOpenCommandMenu?: () => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [copied, setCopied] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const pathname = usePathname();
  const { toast } = useToast();
  const isDark = mounted ? resolvedTheme === "dark" : false;

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      toast("Email copied to clipboard");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast("Could not copy email", "error");
    }
  };

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["overview", ...NAV_LINKS.map((l) => l.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Identity Lockup */}
        <Link
          href="/"
          className="flex items-baseline gap-2.5 min-w-0 group"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="font-semibold text-base tracking-tight text-foreground truncate">
            {PERSONAL_INFO.name}
          </span>
          <span className="hidden sm:inline text-xs text-muted truncate">
            Computer Science
          </span>
        </Link>

        {/* Primary Desktop Section Navigation */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isCurrent =
              (pathname === "/" && activeSection === link.id) ||
              pathname === `/${link.id}` ||
              pathname === `/${link.id}/` ||
              pathname.startsWith(`/${link.id}/`);
            return (
              <a
                key={link.id}
                href={pathname === "/" ? `#${link.id}` : link.href}
                aria-current={isCurrent ? "location" : undefined}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  isCurrent
                    ? "text-foreground bg-surface-subtle"
                    : "text-muted hover:text-foreground hover:bg-surface-subtle/60"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Utility & Recruiter Action Cluster */}
        <div className="flex items-center gap-2 shrink-0">
          {onOpenCommandMenu && (
            <button
              type="button"
              onClick={onOpenCommandMenu}
              aria-label="Open command palette (Ctrl+K or Command+K)"
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-border bg-surface text-xs text-muted hover:text-foreground hover:border-border-strong transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline-block px-1 py-0.25 rounded bg-surface-subtle border border-border font-mono text-[10px] text-subtle">
                ⌘K
              </kbd>
            </button>
          )}

          <AccessibilityMenu />

          {mounted ? (
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-md border border-border bg-surface text-muted hover:text-foreground hover:border-border-strong transition-colors cursor-pointer"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          ) : (
            <div className="w-[34px] h-[34px]" aria-hidden="true" />
          )}

          <a
            href={PERSONAL_INFO.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex btn-primary px-3 py-1.5 text-xs"
          >
            <span>Resume PDF</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md border border-border bg-surface text-muted hover:text-foreground cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-border bg-surface px-4 sm:px-6 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => {
            const isCurrent =
              (pathname === "/" && activeSection === link.id) ||
              pathname === `/${link.id}` ||
              pathname === `/${link.id}/` ||
              pathname.startsWith(`/${link.id}/`);
            return (
              <a
                key={link.id}
                href={pathname === "/" ? `#${link.id}` : link.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isCurrent ? "location" : undefined}
                className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isCurrent
                    ? "bg-surface-subtle text-foreground"
                    : "text-muted hover:text-foreground hover:bg-surface-subtle/60"
                }`}
              >
                {link.name}
              </a>
            );
          })}

          <div className="pt-3 mt-2 border-t border-border flex flex-wrap gap-2">
            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-3 py-1.5 text-xs"
            >
              <span>Resume PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.transcriptPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-3 py-1.5 text-xs"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Transcript ({PERSONAL_INFO.gpa})</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-secondary px-3 py-1.5 text-xs"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? "Copied Email" : "Copy Email"}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
