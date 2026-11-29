/**
 * @file page.tsx
 * @description Unified single-page Server Component entry point for Ved Patel's
 * portfolio, composing the Hero dossier, Case Studies, Architecture Simulator,
 * Academics/Experience timeline, Coursework Tracer, About narrative, and Contact intake.
 */

import Hero from "@/components/features/Hero";
import Projects from "@/components/features/Projects";
import PipelineVisualizer from "@/components/architecture/PipelineVisualizer";
import Experience from "@/components/features/Experience";
import Skills from "@/components/features/Skills";
import About from "@/components/features/About";
import Contact from "@/components/features/Contact";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <Projects />
      <PipelineVisualizer />
      <Experience />
      <Skills />
      <About />
      <Contact />
    </div>
  );
}
