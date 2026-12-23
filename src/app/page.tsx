/**
 * @file page.tsx
 * @description Restrained Swiss-editorial single-page entry point for Ved Patel's
 * portfolio composing Hero, Selected Projects, Experience & Education, and About
 * (followed directly by the collapsed borderless Contact + Footer band in ClientShell).
 */

import Hero from "@/components/features/Hero";
import Projects from "@/components/features/Projects";
import Experience from "@/components/features/Experience";
import About from "@/components/features/About";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Projects />
      <Experience />
      <About />
    </div>
  );
}
