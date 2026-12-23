# Ved Patel — AI / ML & Software Engineering Portfolio

A sharp, restrained Swiss-editorial personal engineering portfolio built with Next.js 16, React 19, TypeScript, MDX, and Tailwind CSS v4, deployed as a static export to [vedpatel.ca](https://vedpatel.ca) on Cloudflare Pages.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Static-F38020?logo=cloudflare)

---

## Architecture Highlights

- **Swiss-Editorial Layout**: `#FAFAFA` / `#09090B` / `#0052CC` palette (with dark mode), hairline dividers, self-hosted Geist Sans & Geist Mono typography, and compact single-page pacing.
- **3 Flagship Builds + MDX Case Studies**: Dedicated `@next/mdx` technical monographs with `TechArticle` JSON-LD for the SEER Lab Honours Thesis (Multi-Agent AI for Code Comprehension), Smart Document Assistant (IBM watsonx.ai RAG), and Polyglot Tutor (HackHive 2026).
- **Pure Static Deployment**: Statically exported Next.js 16 application (`output: "export"`) with hardened `_headers` (CSP, HSTS, COOP, CORP, Nosniff), `_redirects`, `sitemap.xml`, `robots.txt`, Schema.org JSON-LD, and direct `contact@vedpatel.ca` outreach.
- **ATS-Optimized Print Resume (`@media print`)**: Clean monochrome single-page resume layout rendered automatically when printing.

---

## Repository Structure

```
Portfolio/
├── public/                       # Static assets, PDFs, headers & redirects
│   ├── projects/                 # Project interface screenshots
│   ├── ProfilePhoto.JPG          # Profile portrait
│   ├── Ved_Patel_Resume.pdf      # Official resume
│   ├── Ved_Patel_Transcript.pdf  # Official transcript (3.97 / 4.30 GPA)
│   ├── _headers                  # CSP, HSTS, and cache headers
│   ├── _redirects                # Short-link redirects
│   └── humans.txt                # Engineering credits
├── src/
│   ├── app/                      # Next.js 16 App Router (Static Export)
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── experience/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── projects/[slug]/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── features/             # Hero, Projects, Experience, About, Contact
│   │   ├── layout/               # Navbar, Footer, ClientShell
│   │   ├── print/                # PrintResumeView
│   │   ├── providers/            # ThemeProvider
│   │   └── ui/                   # SocialIcons, Toast
│   ├── content/case-studies/     # MDX technical case studies
│   ├── core/                     # Ground-truth data, types, case study registry
│   ├── lib/                      # Schema.org JSON-LD generators
│   └── mdx-components.tsx        # Custom MDX component mapping
├── next.config.ts
├── wrangler.jsonc
└── package.json
```

---

## Development & Build

```bash
# Install dependencies (Node 22 LTS)
npm install

# Run local development server
npm run dev

# Run strict TypeScript typecheck, ESLint, and static build
npm run typecheck
npm run lint
npx next build
```

---

## Contact

- **Site**: [vedpatel.ca](https://vedpatel.ca)
- **Email**: [contact@vedpatel.ca](mailto:contact@vedpatel.ca)
- **GitHub**: [github.com/VedMP](https://github.com/VedMP)
- **LinkedIn**: [linkedin.com/in/ved-patel-cs](https://www.linkedin.com/in/ved-patel-cs/)
