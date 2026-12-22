/**
 * @file layout.tsx
 * @description Root layout for Ved Patel's portfolio.
 * Self-hosts Geist and Geist Mono via next/font/google for strict CSP compatibility (font-src 'self').
 */

import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AccessibilityProvider } from "@/components/providers/AccessibilityProvider";
import ClientShell from "@/components/layout/ClientShell";
import {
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
    "Honours Computer Science student & SEER Lab Honours Thesis researcher at Ontario Tech University (3.97/4.3 GPA, 4× President's List). Seeking 2027 New-Grad AI / ML & Software Engineering roles.",
  metadataBase: new URL("https://vedpatel.ca"),
  authors: [{ name: "Ved Patel", url: "https://vedpatel.ca" }],
  creator: "Ved Patel",
  publisher: "Ved Patel",
  alternates: {
    canonical: "https://vedpatel.ca/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/icon.svg"],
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
      "Honours CS & SEER Lab Honours Thesis researcher at Ontario Tech University (3.97/4.3 GPA). Multi-agent AI for code comprehension, grounded IBM watsonx.ai RAG, C++ systems, and Cloudflare Edge architecture.",
    url: "https://vedpatel.ca",
    siteName: "Ved Patel",
    locale: "en_CA",
    type: "profile",
    firstName: "Ved",
    lastName: "Patel",
    images: [
      {
        url: "/ProfilePhoto.JPG",
        width: 800,
        height: 800,
        alt: "Ved Patel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ved Patel — 2027 New-Grad AI / ML & Software Engineer",
    description:
      "Honours CS & SEER Lab Honours Thesis researcher at Ontario Tech University (3.97/4.3 GPA). Multi-agent AI, grounded RAG pipelines, and C++ systems.",
    images: ["/ProfilePhoto.JPG"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = generatePersonSchema();
  const webSiteSchema = generateWebSiteSchema();
  const projectsSchema = generateProjectsSchema();

  const personSchemaJson = JSON.stringify(personSchema).replace(/</g, "\\u003c");
  const webSiteSchemaJson = JSON.stringify(webSiteSchema).replace(/</g, "\\u003c");
  const projectsSchemaJson = JSON.stringify(projectsSchema).replace(/</g, "\\u003c");

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var mql = window.matchMedia('(prefers-color-scheme: dark)');
                  var useDark = stored === 'dark' || ((!stored || stored === 'system') && mql.matches);
                  var root = document.documentElement;
                  if (useDark) {
                    root.classList.add('dark');
                    root.classList.remove('light');
                    root.style.colorScheme = 'dark';
                  } else {
                    root.classList.remove('dark');
                    root.classList.add('light');
                    root.style.colorScheme = 'light';
                  }
                  if (localStorage.getItem('a11y-high-contrast') === '1') {
                    root.setAttribute('data-contrast', 'high');
                  }
                  if (localStorage.getItem('a11y-large-text') === '1') {
                    root.setAttribute('data-text-scale', 'large');
                  }
                  if (localStorage.getItem('a11y-reduced-motion') === '1') {
                    root.setAttribute('data-motion', 'reduced');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personSchemaJson }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: webSiteSchemaJson }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: projectsSchemaJson }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased min-h-screen bg-background text-foreground selection:bg-accent/20 selection:text-foreground`}
      >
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
          <AccessibilityProvider>
            <ClientShell>{children}</ClientShell>
          </AccessibilityProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
