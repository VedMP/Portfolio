"use client";

/**
 * @file AccessibilityMenu.tsx
 * @description Header popover menu exposing WCAG AAA high-contrast, larger text,
 * and reduced-motion switch controls with Escape/outside-click dismissal and one-click reset.
 */

import { useState, useRef, useEffect } from "react";
import { Accessibility, RotateCcw } from "lucide-react";
import { useAccessibility } from "@/components/providers/AccessibilityProvider";

interface ToggleRowProps {
  label: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
}

function ToggleRow({ label, description, checked, onToggle }: ToggleRowProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-surface-subtle transition-colors cursor-pointer"
    >
      <div className="min-w-0">
        <div className="text-xs font-medium text-foreground">{label}</div>
        <div className="text-[11px] text-muted leading-snug">{description}</div>
      </div>
      <span
        aria-hidden="true"
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors ${
          checked
            ? "bg-accent border-accent"
            : "bg-surface-subtle border-border-strong"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full transition-transform ${
            checked
              ? "translate-x-[18px] bg-accent-foreground"
              : "translate-x-[2px] bg-muted"
          }`}
        />
      </span>
    </button>
  );
}

export default function AccessibilityMenu() {
  const {
    highContrast,
    largeText,
    reducedMotion,
    toggleHighContrast,
    toggleLargeText,
    toggleReducedMotion,
    resetAccessibility,
  } = useAccessibility();

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasActiveOverride = highContrast || largeText || reducedMotion;

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Accessibility and display settings"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title="Accessibility settings (High Contrast, Text Scale, Reduced Motion)"
        className={`relative p-2 rounded-md border transition-colors cursor-pointer ${
          hasActiveOverride
            ? "border-accent text-accent bg-accent-soft"
            : "border-border bg-surface text-muted hover:text-foreground hover:border-border-strong"
        }`}
      >
        <Accessibility className="w-4 h-4" aria-hidden="true" />
        {hasActiveOverride && (
          <span
            aria-hidden="true"
            className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-accent"
          />
        )}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Accessibility preferences"
          className="absolute right-0 mt-2 w-72 rounded-xl border border-border-strong bg-surface shadow-lg z-50 p-1.5"
        >
          <div className="flex items-center justify-between px-3 py-2 border-b border-border mb-1">
            <span className="text-xs font-semibold text-foreground">
              Accessibility &amp; Display
            </span>
            {hasActiveOverride && (
              <button
                type="button"
                onClick={resetAccessibility}
                className="inline-flex items-center gap-1 text-[11px] font-mono text-accent hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div className="space-y-0.5">
            <ToggleRow
              label="High Contrast (WCAG AAA)"
              description="Sharpens ink, borders, and focus rings"
              checked={highContrast}
              onToggle={toggleHighContrast}
            />
            <ToggleRow
              label="Larger Text (112.5%)"
              description="Scales base typography without zoom"
              checked={largeText}
              onToggle={toggleLargeText}
            />
            <ToggleRow
              label="Reduce Motion"
              description="Disables transitions and motion effects"
              checked={reducedMotion}
              onToggle={toggleReducedMotion}
            />
          </div>
        </div>
      )}
    </div>
  );
}
