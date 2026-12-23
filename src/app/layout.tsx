/**
 * @file layout.tsx
 * @description Root layout for Ved Patel's portfolio.
 * Self-hosts Geist and Geist Mono via next/font/google on <html> for strict CSP
 * compatibility (font-src 'self') and reliable Tailwind CSS v4 @theme variable resolution.
 */

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import ClientShell from "@/components/layout/ClientShell";
import {
  DEFAULT_OG_IMAGE,
  generatePersonSchema,
  generateWebSiteSchema,
  generateProjectsSchema,
} from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Ved Patel — 2027 New-Grad AI / ML & Software Engineer",
  description:
    "Honours Computer Science student & SEER Lab Honours Thesis researcher at Ontario Tech University (3.97/4.30 GPA, 4× President's List). Seeking 2027 New-Grad AI / ML & Software Engineering roles.",
  metadataBase: new URL("https://vedpatel.ca"),
  authors: [{ name: "Ved Patel", url: "https://vedpatel.ca" }],
  creator: "Ved Patel",
  publisher: "Ved Patel",
  alternates: {
    canonical: "https://vedpatel.ca/",
  },
  keywords: [
    "Ved Patel",
    "vedpatel.ca",
    "Ontario Tech University",
    "SEER Lab",
    "Computer Science",
    "2027 New Grad Software Engineer",
    "2027 New Grad AI ML Engineer",
    "Machine Learning Engineer",
    "Backend Engineer",
    "Applied AI Engineer",
    "Multi-Agent AI",
    "Program Comprehension",
    "Systems Programming",
    "Generative AI",
    "RAG",
    "LangChain",
    "ChromaDB",
    "IBM watsonx.ai",
    "C++",
  ],
  openGraph: {
    title: "Ved Patel — 2027 New-Grad AI / ML & Software Engineer",
    description:
      "Honours CS & SEER Lab Honours Thesis researcher at Ontario Tech University (3.97/4.30 GPA). Multi-agent AI for code comprehension, grounded IBM watsonx.ai RAG, and C++ systems.",
    url: "https://vedpatel.ca",
    siteName: "Ved Patel",
    locale: "en_CA",
    type: "profile",
    firstName: "Ved",
    lastName: "Patel",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ved Patel — 2027 New-Grad AI / ML & Software Engineer",
    description:
      "Honours CS & SEER Lab Honours Thesis researcher at Ontario Tech University (3.97/4.30 GPA). Multi-agent AI, grounded RAG pipelines, and C++ systems.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

const PERSON_SCHEMA_JSON = JSON.stringify(generatePersonSchema()).replace(
  /</g,
  "\\u003c"
);
const WEBSITE_SCHEMA_JSON = JSON.stringify(generateWebSiteSchema()).replace(
  /</g,
  "\\u003c"
);
const PROJECTS_SCHEMA_JSON = JSON.stringify(generateProjectsSchema()).replace(
  /</g,
  "\\u003c"
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: PERSON_SCHEMA_JSON }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: WEBSITE_SCHEMA_JSON }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: PROJECTS_SCHEMA_JSON }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground selection:bg-accent/20 selection:text-foreground">
        <a
          href="#main-content"
          className="fixed top-4 left-4 z-[100] -translate-y-[200%] rounded-md bg-accent px-3 py-1.5 text-xs font-mono font-medium text-accent-foreground transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ClientShell>{children}</ClientShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
