/**
 * @file experience/page.tsx
 * @description Standalone static route for academics, hackathons, and simulations with dedicated SEO metadata.
 */

import type { Metadata } from "next";
import Link from "next/link";
import Experience from "@/components/features/Experience";

export const metadata: Metadata = {
  title: "Academics, Hackathons & Engineering Simulations | Ved Patel",
  description:
    "Honours B.Sc. in Computer Science at Ontario Tech University (3.97/4.3 GPA), HackHive 2026 backend engineering, and Electronic Arts C++ memory optimization simulation.",
  alternates: {
    canonical: "https://vedmpatel.me/experience/",
  },
};

export default function ExperiencePage() {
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
      <Experience />
    </div>
  );
}
