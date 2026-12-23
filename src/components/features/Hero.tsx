/**
 * @file Hero.tsx
 * @description Minimal Swiss-editorial hero with a crisp portrait beside the
 * primary heading and two-line 2027 New-Grad summary, plus two non-wrapping
 * actions (Resume PDF + copyable contact@vedpatel.ca).
 */

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/core/data";
import CopyEmailButton from "@/components/ui/CopyEmailButton";

export default function Hero() {
  return (
    <section
      id="overview"
      tabIndex={-1}
      className="pt-2 pb-10 sm:pb-12 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <div className="flex items-center sm:items-start gap-4 sm:gap-6">
        <div className="relative w-24 h-24 sm:w-[112px] sm:h-[112px] shrink-0 overflow-hidden rounded-xl border border-border bg-surface-subtle">
          <Image
            src="/ProfilePhoto.JPG"
            alt={PERSONAL_INFO.name}
            width={224}
            height={224}
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_35%]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="text-[1.75rem] sm:text-[2.5rem] font-semibold tracking-[-0.03em] leading-[1.08] text-foreground">
            {PERSONAL_INFO.name}
          </h1>

          <p className="mt-2 sm:mt-2.5 max-w-[60ch] text-sm sm:text-base text-muted leading-relaxed">
            Honours CS student &amp; SEER Lab thesis researcher at Ontario Tech
            (3.97 / 4.30 GPA), targeting{" "}
            <span className="text-foreground font-medium">
              2027 New-Grad AI / ML &amp; Software Engineering
            </span>{" "}
            roles.
          </p>
        </div>
      </div>

      <div className="mt-5 sm:mt-6 sm:pl-[136px] flex items-center gap-2.5">
        <a
          href={PERSONAL_INFO.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-3.5 py-2 text-xs sm:text-[13px] whitespace-nowrap shrink-0"
        >
          <span>Resume PDF</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <CopyEmailButton
          label={PERSONAL_INFO.email}
          copiedLabel="Copied!"
          ariaLabel={`Copy ${PERSONAL_INFO.email} to clipboard`}
          copiedAriaLabel="Email copied to clipboard"
          className="btn-secondary px-3 sm:px-3.5 py-2 text-xs sm:text-[13px] font-mono whitespace-nowrap shrink-0"
          iconClassName="w-3.5 h-3.5 text-muted shrink-0"
          copiedIconClassName="w-3.5 h-3.5 text-accent shrink-0"
        />
      </div>
    </section>
  );
}
