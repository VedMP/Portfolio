# Ved Patel — AI Systems & Software Engineering Portfolio

A production-grade, durable personal engineering portfolio built with Next.js 16, React 19, TypeScript, MDX, and Tailwind CSS v4, deployed to [vedpatel.ca](https://vedpatel.ca) via Cloudflare Pages global edge CDN.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Edge-F38020?logo=cloudflare)

---

## ✨ Architectural Features

- **Interactive Systems Architecture Visualizer**: Step-by-step visual pipeline explorer demonstrating dense vector RAG (IBM watsonx.ai + ChromaDB), Multi-Agent Teacher-TA verification loops (HackHive 2026), and C++ memory optimization with full ARIA tab keyboard navigation.
- **Command Palette (`⌘K` / `Ctrl+K` / `/`)**: Instant keyboard and button-triggered navigation across sections, auto-expanding case studies, theme toggling, accessibility controls, and quick actions with background `inert` focus isolation.
- **Bidirectional Coursework & Evidence Tracer**: Interactive Ontario Tech University transcript table paired with the technical stack matrix to cross-trace university courses, technologies, and applied builds.
- **ATS-Optimized Printable Resume View (`@media print`)**: Zero-clutter, black-and-white, single-page ATS-formatted resume generated directly on print.
- **Organic Traffic & Search Engine Discovery**: Full Schema.org JSON-LD microdata (`Person`, `WebSite`, `SoftwareSourceCode`), unique per-route metadata & canonicals, OpenGraph, Twitter Cards, dynamic sitemap.xml, and robots.txt.
- **Cloudflare Pages Edge Functions**: Serverless edge backend (`/functions/api/contact`) wired to Cloudflare's native `send_email` (`cloudflare:email`) binding (`CONTACT_EMAIL`) and **Cloudflare Turnstile** (`siteverify` with hostname pinning), enforcing strict origin + `Sec-Fetch-Site` isolation, byte-accurate 10 KB body caps, RFC 2822 header CRLF stripping, fail-closed checks, and honeypot short-circuiting without breaking static export (`output: "export"`).
- **Engineering Case Studies (MDX)**: Static `@next/mdx` technical monographs with `TechArticle` JSON-LD covering the SEER Lab Honours Thesis, Polyglot Tutor (HackHive 2026), and Smart Document Assistant (IBM watsonx.ai RAG).
- **High-Contrast & WCAG AAA Accessibility**: Non-destructive contrast, text-scale, and reduced-motion modes, standard CSS scrollbars, post-interaction `:user-invalid` form validation, and zero external motion runtime bloat.
- **Strict Content Security Policy (CSP)**: Hardened headers with HSTS, COOP, CORP, Nosniff, and granular script allowances.
- **100% Factual Ground Truth**: Strictly represents verified academic standing (3.97 GPA @ Ontario Tech University, 4-time President's / Dean's List) and verified capstone / hackathon engineering architectures.

---

## 📁 Clean Repository Architecture

```
Portfolio/
├── functions/                    # Cloudflare Pages Edge Functions (Backend Scope)
│   └── api/
│       └── contact.ts            # Hardened, byte-capped, honeypot-protected contact endpoint
├── public/                       # Static assets, transcripts, and headers
│   ├── projects/                 # Case study graphics
│   ├── ProfilePhoto.JPG          # Professional profile photo
│   ├── Ved_Patel_Resume.pdf      # Official resume
│   ├── Ved_Patel_Transcript.pdf  # Official academic transcript (3.97 GPA)
│   ├── _headers                  # Strict CSP & security policies
│   └── humans.txt                # Engineering standards & credits
├── src/
│   ├── app/                      # Next.js 16 App Router (Static Export)
│   │   ├── about/page.tsx        # Standalone About route with unique metadata & canonical
│   │   ├── contact/page.tsx      # Standalone Contact route with unique metadata & canonical
│   │   ├── experience/page.tsx   # Standalone Experience route with unique metadata & canonical
│   │   ├── projects/page.tsx     # Standalone Projects route with unique metadata & canonical
│   │   ├── globals.css           # Technical Monograph design tokens, scrollbars & print engine
│   │   ├── layout.tsx            # Global layout shell, self-hosted fonts & XSS-escaped JSON-LD
│   │   ├── page.tsx              # Unified Server Component portfolio entry point
│   │   ├── not-found.tsx         # Custom 404 page
│   │   ├── sitemap.ts            # Static sitemap generator
│   │   └── robots.ts             # Static robots.txt
│   ├── components/
│   │   ├── architecture/         # PipelineVisualizer (interactive ARIA-tabbed trace simulator)
│   │   ├── cmdk/                 # CommandPalette (⌘K / Ctrl+K / / with inert focus isolation)
│   │   ├── features/             # Hero, Projects, Experience, Skills, About, Contact
│   │   ├── layout/               # Navbar, Footer, and ClientShell
│   │   ├── print/                # PrintResumeView (ATS-compliant single-page print view)
│   │   ├── providers/            # ThemeProvider & AccessibilityProvider (WCAG AAA controls)
│   │   └── ui/                   # AccessibilityMenu, SocialIcons, Toast notifications
│   ├── core/                     # Contract & Type Scope (Single Source of Truth)
│   │   ├── types.ts              # Strict TypeScript interfaces
│   │   └── data.ts               # Verified ground-truth portfolio data
│   └── lib/                      # Schema.org JSON-LD generators
├── AGENTS.md                     # Next.js 16 local agent documentation pointer
├── DESIGN.md                     # Technical Monograph design system specification
├── PRODUCT.md                    # Verified product truth & target recruiter context
├── next.config.ts                # Turbopack static export configuration
├── package.json                  # Root dependencies & scripts
├── tsconfig.json                 # TypeScript path aliases
└── README.md                     # Repository documentation
```

---

## 🚀 Development & Build

### Prerequisites
- Node.js 22 LTS (`.node-version` / `.nvmrc`)
- npm, pnpm, or bun

### Commands
```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run strict TypeScript typecheck
npm run typecheck

# Run ESLint validation (zero warnings/errors)
npm run lint

# Build static production export for Cloudflare Pages
npm run build
```

---

## 📬 Contact & Coordinates

- **Domain**: [vedpatel.ca](https://vedpatel.ca)
- **Email**: [vedmpatel2005@gmail.com](mailto:vedmpatel2005@gmail.com)
- **LinkedIn**: [ved-patel-cs](https://www.linkedin.com/in/ved-patel-cs/)
- **GitHub**: [VedMP](https://github.com/VedMP)
- **Academic GitHub**: [VedPatel169](https://github.com/VedPatel169)
