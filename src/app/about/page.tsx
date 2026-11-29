/**
 * @file about/page.tsx
 * @description Standalone static route for the About section with dedicated SEO metadata.
 */

import type { Metadata } from "next";
import Link from "next/link";
import About from "@/components/features/About";

export const metadata: Metadata = {
  title: "About Ved Patel — Honours Computer Science @ Ontario Tech",
  description:
    "Background, systems engineering philosophy, and academic credentials for Ved Patel, Honours Computer Science candidate graduating April 2027.",
  alternates: {
    canonical: "https://vedmpatel.me/about/",
  },
};

export default function AboutPage() {
  return (
    <div className="pt-8 pb-12">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-foreground transition-colors"
        >
          <span>← Return to Overview</span>
        </Link>
      </div>
      <About />
    </div>
  );
}
