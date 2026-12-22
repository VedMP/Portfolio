/**
 * @file projects/page.tsx
 * @description Standalone static route for engineering case studies with dedicated SEO metadata.
 */

import type { Metadata } from "next";
import Link from "next/link";
import Projects from "@/components/features/Projects";

export const metadata: Metadata = {
  title: "Engineering Case Studies & Systems Builds | Ved Patel",
  description:
    "Technical case studies and production builds by Ved Patel spanning Honours Thesis multi-agent AI for code comprehension, grounded IBM watsonx.ai RAG, 18-language multi-agent verification, C++ memory layout optimization, and Cloudflare Edge security.",
  alternates: {
    canonical: "https://vedpatel.ca/projects/",
  },
};

export default function ProjectsPage() {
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
      <Projects />
    </div>
  );
}
