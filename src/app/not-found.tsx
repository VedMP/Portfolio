/**
 * @file not-found.tsx
 * @description Custom 404 fallback page for unmatched routes in the Cloudflare Pages static export.
 */

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="py-20 space-y-5">
      <div className="font-mono text-xs text-accent font-semibold">
        404 · Route Not Found
      </div>
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
        This page isn&apos;t in the static manifest.
      </h1>
      <p className="text-sm text-muted max-w-md leading-relaxed">
        The requested path doesn&apos;t exist on this Cloudflare Pages static
        export.
      </p>
      <div className="pt-2">
        <Link href="/" className="btn-primary px-4 py-2 text-xs">
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Return to Overview</span>
        </Link>
      </div>
    </div>
  );
}
