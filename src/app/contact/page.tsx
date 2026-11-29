/**
 * @file contact/page.tsx
 * @description Standalone static route for direct New Grad inquiries with dedicated SEO metadata.
 */

import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/features/Contact";

export const metadata: Metadata = {
  title: "Direct Contact & New Grad Software Engineering Inquiries | Ved Patel",
  description:
    "Contact Ved Patel for full-time New Grad Software Engineering, Backend, Systems, and Applied AI roles starting April / May 2027.",
  alternates: {
    canonical: "https://vedmpatel.me/contact/",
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
