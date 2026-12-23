"use client";

/**
 * @file Navbar.tsx
 * @description Restrained Swiss-editorial sticky top navigation bar with section
 * anchors, sub-route active state, light/dark toggle, and direct Resume PDF link.
 */

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { PERSONAL_INFO } from "@/core/data";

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
  { id: "experience", name: "Experience", href: "/#experience" },
  { id: "about", name: "About", href: "/#about" },
  { id: "contact", name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const pathname = usePathname();
  const isDark = mounted ? resolvedTheme === "dark" : false;

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = ["overview", ...NAV_LINKS.map((l) => l.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const intersecting = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target.id);
          } else {
            intersecting.delete(entry.target.id);
          }
        }
        const topActive = ids.find((id) => intersecting.has(id));
        if (topActive) {
          setActiveSection(topActive);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md no-print">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-semibold text-[15px] tracking-tight text-foreground hover:text-accent transition-colors truncate"
          onClick={() => setMobileMenuOpen(false)}
        >
          {PERSONAL_INFO.name}
        </Link>

        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <nav
            aria-label="Primary sections"
            className="hidden sm:flex items-center gap-5"
          >
            {NAV_LINKS.map((link) => {
              const isCurrent =
                (pathname === "/" && activeSection === link.id) ||
                pathname === `/${link.id}` ||
                pathname === `/${link.id}/` ||
                pathname.startsWith(`/${link.id}/`);
              const className = `text-xs font-medium transition-colors ${
                isCurrent
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              }`;
              return pathname === "/" ? (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isCurrent ? "location" : undefined}
                  className={className}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.id}
                  href={link.href}
                  aria-current={isCurrent ? "location" : undefined}
                  className={className}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {mounted ? (
              <button
                type="button"
                onClick={toggleTheme}
                className="p-1.5 rounded-md text-muted hover:text-foreground hover:bg-surface-subtle transition-colors cursor-pointer touch-manipulation"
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
              <div className="w-7 h-7" aria-hidden="true" />
            )}

            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-accent transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-subtle" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="sm:hidden p-1.5 rounded-md text-muted hover:text-foreground hover:bg-surface-subtle cursor-pointer touch-manipulation"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="sm:hidden border-t border-border bg-background px-5 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) =>
            pathname === "/" ? (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                {link.name}
              </Link>
            )
          )}
          <a
            href={PERSONAL_INFO.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 inline-flex items-center gap-1 text-sm font-medium text-accent"
          >
            <span>Resume PDF</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>
      ) : null}
    </header>
  );
}
