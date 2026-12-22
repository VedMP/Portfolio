/**
 * @file contact/page.tsx
 * @description Standalone static route for direct New Grad inquiries with dedicated SEO metadata.
 */

import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/features/Contact";

export const metadata: Metadata = {
  title: "Direct Contact & 2027 New-Grad AI / SWE Inquiries | Ved Patel",
  description:
    "Contact Ved Patel for full-time 2027 New-Grad AI / ML, Software Engineering, Backend, and Systems roles starting April / May 2027.",
  alternates: {
    canonical: "https://vedpatel.ca/contact/",
  },
};

export default function ContactPage() {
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
      <Contact />
    </div>
  );
}
