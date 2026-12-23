/**
 * @file mdx-components.tsx
 * @description Required App Router MDX component mapping styled with the
 * Technical Monograph design system tokens (Geist Sans, Geist Mono, hairline borders).
 */

import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

const components: MDXComponents = {
  h1: ({ children, ...props }: ComponentPropsWithoutRef<"h1">) => (
    <h1
      className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mt-8 mb-4"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mt-10 mb-3 pt-6 border-t border-border"
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="text-base sm:text-lg font-semibold text-foreground mt-6 mb-2"
      {...props}
    >
      {children}
    </h3>
  ),
  h4: ({ children, ...props }: ComponentPropsWithoutRef<"h4">) => (
    <h4 className="text-sm font-semibold text-foreground mt-5 mb-2" {...props}>
      {children}
    </h4>
  ),
  p: ({ children, ...props }: ComponentPropsWithoutRef<"p">) => (
    <p
      className="text-sm sm:text-[15px] text-muted leading-relaxed my-3.5 max-w-[68ch]"
      {...props}
    >
      {children}
    </p>
  ),
  strong: ({ children, ...props }: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-foreground" {...props}>
      {children}
    </strong>
  ),
  ul: ({ children, ...props }: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="my-4 space-y-2 pl-5 list-disc text-sm sm:text-[15px] text-muted leading-relaxed max-w-[68ch]"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="my-4 space-y-2 pl-5 list-decimal text-sm sm:text-[15px] text-muted leading-relaxed max-w-[68ch]"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }: ComponentPropsWithoutRef<"li">) => (
    <li className="pl-1" {...props}>
      {children}
    </li>
  ),
  a: ({ href = "", children, ...props }: ComponentPropsWithoutRef<"a">) => {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link
          href={href}
          className="text-accent hover:underline font-medium underline-offset-2"
          {...props}
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent hover:underline font-medium underline-offset-2"
        {...props}
      >
        {children}
      </a>
    );
  },
  blockquote: ({
    children,
    ...props
  }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-5 px-4 py-3 rounded-lg border border-border bg-surface-subtle text-sm text-foreground"
      {...props}
    >
      {children}
    </blockquote>
  ),
  pre: ({ children, ...props }: ComponentPropsWithoutRef<"pre">) => (
    <pre
      tabIndex={0}
      className="my-5 p-4 rounded-lg border font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto"
      style={{
        backgroundColor: "var(--code-bg)",
        color: "var(--code-fg)",
        borderColor: "var(--code-border)",
        colorScheme: "dark",
      }}
      {...props}
    >
      {children}
    </pre>
  ),
  code: ({ children, className, ...props }: ComponentPropsWithoutRef<"code">) => {
    const isCodeBlock = Boolean(className?.includes("language-"));
    if (isCodeBlock) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="px-1.5 py-0.5 rounded bg-surface-subtle border border-border font-mono text-[12px] text-foreground"
        {...props}
      >
        {children}
      </code>
    );
  },
  table: ({ children, ...props }: ComponentPropsWithoutRef<"table">) => (
    <div className="my-6 rounded-lg border border-border overflow-x-auto bg-surface">
      <table
        className="w-full text-left border-collapse text-xs tabular-nums"
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }: ComponentPropsWithoutRef<"thead">) => (
    <thead
      className="border-b border-border bg-surface-subtle text-[11px] text-subtle"
      {...props}
    >
      {children}
    </thead>
  ),
  tbody: ({ children, ...props }: ComponentPropsWithoutRef<"tbody">) => (
    <tbody className="divide-y divide-border" {...props}>
      {children}
    </tbody>
  ),
  tr: ({ children, ...props }: ComponentPropsWithoutRef<"tr">) => (
    <tr className="align-top" {...props}>
      {children}
    </tr>
  ),
  th: ({ children, ...props }: ComponentPropsWithoutRef<"th">) => (
    <th scope="col" className="px-4 py-2.5 font-medium text-foreground" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }: ComponentPropsWithoutRef<"td">) => (
    <td className="px-4 py-2.5 text-muted leading-relaxed" {...props}>
      {children}
    </td>
  ),
  hr: (props: ComponentPropsWithoutRef<"hr">) => (
    <hr className="my-8 border-border" {...props} />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
