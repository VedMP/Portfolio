"use client";

/**
 * @file PrintResumeButton.tsx
 * @description Leaf client trigger for the ATS-friendly @media print resume view.
 */

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="text-muted hover:text-foreground transition-colors cursor-pointer touch-manipulation"
      title="Print ATS-Friendly One-Page Resume"
    >
      Print ATS
    </button>
  );
}
