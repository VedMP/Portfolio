/**
 * @file About.tsx
 * @description Concise, borderless hairline-separated About band written in a
 * direct human voice with zero cards, icons, metric grids, or tech chips.
 */

export default function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="py-10 sm:py-12 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2 sm:gap-8 items-baseline">
        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground">
          About
        </h2>

        <p className="text-sm sm:text-[15px] text-muted leading-relaxed max-w-[65ch]">
          I&rsquo;m a final-year Honours Computer Science student at Ontario Tech
          University (3.97 / 4.30 GPA, graduating April 2027), currently writing
          my Honours Thesis at SEER Lab on multi-agent AI for code
          comprehension. I enjoy building grounded applied AI systems alongside
          fast, reliable backend and web software where clean architecture
          matters. I&rsquo;m seeking full-time 2027 New-Grad AI / ML and Software
          Engineering roles starting Spring 2027.
        </p>
      </div>
    </section>
  );
}
