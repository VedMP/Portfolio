/**
 * @file projects/[slug]/page.tsx
 * @description Statically exported MDX engineering case study pages with
 * per-route SEO metadata, canonical URLs, XSS-escaped TechArticle JSON-LD,
 * and an explicit static loader map (preventing dynamic path traversal).
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import {
  CASE_STUDIES,
  getCaseStudyBySlug,
  type CaseStudySlug,
} from "@/core/case-studies";
import {
  DEFAULT_OG_IMAGE,
  generateTechArticleSchema,
  SITE_URL,
} from "@/lib/seo";

export const dynamicParams = false;

const MDX_LOADERS: Record<
  CaseStudySlug,
  () => Promise<{ default: React.ComponentType }>
> = {
  "honours-thesis": () => import("@/content/case-studies/honours-thesis.mdx"),
  "smart-document-assistant": () =>
    import("@/content/case-studies/smart-document-assistant.mdx"),
  "polyglot-tutor": () => import("@/content/case-studies/polyglot-tutor.mdx"),
};

export function generateStaticParams(): Array<{ slug: CaseStudySlug }> {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Case Study Not Found | Ved Patel" };
  }

  const canonicalUrl = `${SITE_URL}/projects/${study.slug}/`;

  return {
    title: `${study.title} | Ved Patel`,
    description: study.description,
    keywords: study.tags,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: `${study.title} — Case Study | Ved Patel`,
      description: study.description,
      publishedTime: study.publishedAt,
      modifiedTime: study.updatedAt,
      authors: ["Ved Patel"],
      tags: study.tags,
      siteName: "Ved Patel",
      locale: "en_CA",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | Ved Patel`,
      description: study.description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const { default: ArticleContent } = await MDX_LOADERS[study.slug]();
  const techArticleJson = JSON.stringify(
    generateTechArticleSchema(study)
  ).replace(/</g, "\\u003c");

  const siblingStudies = CASE_STUDIES.filter((item) => item.slug !== study.slug);

  return (
    <article className="pt-4 pb-12 max-w-4xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: techArticleJson }}
      />

      {/* Top Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/projects/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Engineering Case Studies</span>
        </Link>
        <div className="inline-flex items-center gap-3 font-mono text-[11px] text-subtle tabular-nums">
          <span>Case Study {study.number}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {study.readingTime}
          </span>
        </div>
      </div>

      {/* Monograph Header */}
      <header className="pb-8 border-b border-border space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-medium text-accent">{study.category}</p>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-foreground leading-tight">
            {study.title}
          </h1>
          <p className="text-sm sm:text-base text-muted">{study.subtitle}</p>
        </div>

        <p className="text-sm sm:text-[15px] text-foreground leading-relaxed max-w-[65ch]">
          {study.description}
        </p>

        {/* Tabular Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-3.5 border-y border-border tabular-nums">
          {study.metrics.map((metric) => (
            <div key={metric.label} className="space-y-0.5">
              <div className="text-[11px] text-subtle">{metric.label}</div>
              <div className="font-mono text-sm font-semibold text-foreground">
                {metric.value}
              </div>
              <div className="text-[11px] text-muted">{metric.detail}</div>
            </div>
          ))}
        </div>

        {/* Tags & External Links */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-subtle text-foreground border border-border"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {study.githubUrl && (
              <a
                href={study.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Source Repository</span>
                <ArrowUpRight className="w-3 h-3 text-muted" aria-hidden="true" />
              </a>
            )}
            {study.externalUrl && (
              <a
                href={study.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{study.externalLabel || "Reference"}</span>
                <ArrowUpRight className="w-3 h-3 text-muted" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* MDX Body */}
      <div className="pt-2">
        <ArticleContent />
      </div>

      {/* Sibling Case Studies Footer */}
      <nav
        aria-label="More engineering case studies"
        className="mt-12 pt-8 border-t border-border space-y-4"
      >
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-sm font-semibold text-foreground">
            More Engineering Case Studies
          </h2>
          <Link
            href="/contact/"
            className="text-xs font-medium text-accent hover:underline"
          >
            Discuss 2027 New-Grad roles →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {siblingStudies.map((item) => (
            <Link
              key={item.slug}
              href={`/projects/${item.slug}/`}
              className="group p-4 rounded-xl border border-border bg-surface hover:border-border-strong transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-subtle tabular-nums">
                <span className="text-accent font-semibold">{item.number}</span>
                <span>{item.readingTime}</span>
              </div>
              <div className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                {item.title}
              </div>
              <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </nav>
    </article>
  );
}
