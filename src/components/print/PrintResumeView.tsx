/**
 * @file PrintResumeView.tsx
 * @description ATS-optimized, monochrome single-page resume rendered strictly under
 * @media print (.print-only), sourced directly from verified core/data.ts records.
 */

import {
  PERSONAL_INFO,
  PROJECTS,
  EXPERIENCES,
  SKILL_GROUPS,
  CERTIFICATES,
} from "@/core/data";

export default function PrintResumeView() {
  return (
    <div className="print-only p-8 text-black bg-white max-w-4xl mx-auto font-sans leading-normal">
      {/* Resume Header */}
      <div className="text-center pb-3 mb-4 border-b-2 border-black">
        <h1 className="text-2xl font-bold uppercase tracking-wide mb-1">
          {PERSONAL_INFO.name}
        </h1>
        <div className="text-xs space-x-2">
          <span>{PERSONAL_INFO.shortLocation}</span>
          <span>•</span>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="text-black no-underline">
            {PERSONAL_INFO.email}
          </a>
          <span>•</span>
          <a href="https://vedpatel.ca" className="text-black">
            vedpatel.ca
          </a>
        </div>
        <div className="text-xs space-x-2 mt-1">
          <a href={PERSONAL_INFO.socials.github} className="text-black">
            github.com/VedMP
          </a>
          <span>•</span>
          <a href={PERSONAL_INFO.socials.linkedin} className="text-black">
            linkedin.com/in/ved-patel-cs
          </a>
        </div>
      </div>

      {/* Education */}
      <section className="mb-4">
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2">
          Education
        </h2>
        <div className="text-xs">
          <div className="flex justify-between items-baseline font-bold">
            <span>{PERSONAL_INFO.institution} — Oshawa, ON, Canada</span>
            <span>Sep 2023 – April 2027 (Expected)</span>
          </div>
          <div className="flex justify-between items-baseline italic">
            <span>{PERSONAL_INFO.degree}</span>
            <span className="font-bold not-italic">
              {PERSONAL_INFO.gpa} GPA ({PERSONAL_INFO.academicStanding})
            </span>
          </div>
        </div>
      </section>

      {/* Experience & Research */}
      <section className="mb-4">
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2">
          Research &amp; Experience
        </h2>
        <div className="space-y-2 text-xs">
          {EXPERIENCES.map((item) => (
            <div key={item.id}>
              <div className="flex justify-between items-baseline font-bold">
                <span>
                  {item.title} — {item.institution}
                </span>
                <span className="font-normal font-mono">{item.period}</span>
              </div>
              <p className="mt-0.5">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Projects */}
      <section className="mb-4">
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2">
          Selected Projects
        </h2>
        <div className="space-y-2 text-xs">
          {PROJECTS.map((proj) => (
            <div key={proj.id}>
              <div className="flex justify-between items-baseline font-bold">
                <span>
                  {proj.title} | {proj.subtitle}
                </span>
                <span className="font-normal font-mono">
                  {proj.tags.slice(0, 4).join(" · ")} ({proj.year})
                </span>
              </div>
              <p className="mt-0.5">{proj.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-4">
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-2">
          Technical Skills
        </h2>
        <div className="text-xs space-y-1">
          {SKILL_GROUPS.map((group) => (
            <div key={group.name} className="flex">
              <span className="font-bold w-44 shrink-0">{group.name}:</span>
              <span>{group.skills.join(", ")}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Certificates */}
      <section>
        <h2 className="text-sm font-bold uppercase tracking-wider border-b border-black pb-0.5 mb-1.5">
          Certificates
        </h2>
        <ul className="list-disc list-inside text-xs space-y-0.5">
          {CERTIFICATES.map((cert) => (
            <li key={cert.title}>
              <strong>{cert.title}</strong> ({cert.issuer}) — {cert.year}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
