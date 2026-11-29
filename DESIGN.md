# Design System — Technical Monograph (`vedmpatel.me`)

## Visual World & Aesthetic Principles
- **Identity:** Precision-engineered Computer Science dossier inspired by technical documentation monographs and high-craft engineering sites (clear hierarchy, zero decorative gradients, zero AI-slop templates).
- **Anti-Slop Bans:**
  - Never use `Instrument Serif` / `Plus Jakarta Sans` warm-cream-and-terracotta clichés.
  - Never place uppercase tracked monospace eyebrows/kickers above headings.
  - Never use one-sided colored border bars (`border-l-[3px]`) on rounded boxes.
  - Never use `<Sparkles />` or AI cliché icons on controls.
  - Never use placeholder names like "Alex Chen" in form inputs.
  - Reserve `font-mono` strictly for code, byte offsets, course codes, grades, data contracts, timestamps, and keyboard shortcuts (`⌘K`).

## Typography
- **Primary Sans:** `Geist` (`--font-geist-sans`) with OpenType technical features (`"cv02", "cv03", "cv04", "cv11"`), `text-wrap: balance` on headings, `text-wrap: pretty` on body copy (`60–65ch` measure).
- **Monospace:** `Geist Mono` (`--font-geist-mono`) paired with `.tabular-nums` (`font-variant-numeric: tabular-nums`) on GPA, memory offsets, course grades, and metrics.

## Color & Surface Tokens
- **Light Mode (Technical Paper & Carbon Ink):**
  - `--background: #fafafa`, `--surface: #ffffff`, `--surface-subtle: #f4f4f5`, `--border: #e4e4e7`, `--border-strong: #c4c4cc`
  - `--foreground: #09090b`, `--text-secondary: #3f3f46`, `--text-muted: #5c5c66`
  - `--accent: #0052cc`, `--accent-hover: #003e99`, `--accent-foreground: #ffffff`
- **Dark Mode (Carbon Matte & Silica Ink):**
  - `--background: #09090b`, `--surface: #111114`, `--surface-subtle: #18181c`, `--border: #232329`, `--border-strong: #3a3a44`
  - `--foreground: #f4f4f5`, `--text-secondary: #a1a1aa`, `--text-muted: #8e8e98`
  - `--accent: #4c9aff`, `--accent-hover: #79b8ff`, `--accent-foreground: #09090b`

## Accessibility & Motion
- **Interactive Display Controls (`AccessibilityProvider` + `AccessibilityMenu`):**
  - `data-contrast="high"` — non-destructive WCAG AAA high-contrast token overrides (no CSS `filter` blur).
  - `data-text-scale="large"` — scales root font size to `112.5%` cleanly.
  - `data-motion="reduced"` — disables transitions/animations alongside `@media (prefers-reduced-motion: reduce)` with zero external runtime motion library overhead.
- **Interaction Physics & Scrollbars:** Custom `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, explicit property transitions (never `transition: all`), `:active { transform: scale(0.98); }`, standard `scrollbar-width: thin` / `scrollbar-color` with `@supports not (scrollbar-color: auto)` WebKit fallback, and instant keyboard/button-triggered `CommandPalette` (`⌘K` / `/`) with background `inert` focus isolation.
