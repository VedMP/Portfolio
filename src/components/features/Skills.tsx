"use client";

/**
 * @file Skills.tsx
 * @description Ontario Tech University transcript table paired with a bidirectional
 * course-and-skill evidence tracer allowing recruiters to cross-inspect courses,
 * technologies, and linked engineering builds.
 */

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import {
  SKILL_GROUPS,
  PROJECTS,
  VERIFIED_COURSEWORK,
  PERSONAL_INFO,
} from "@/core/data";

const COURSE_SKILL_MAP: Record<string, string[]> = {
  Python: ["CSCI 2000U", "CSCI 2010U", "CSCI 3070U"],
  "C++": ["CSCI 3310U", "CSCI 2010U", "CSCI 2050U", "CSCI 3090U"],
  Java: ["CSCI 2040U", "CSCI 2020U"],
  TypeScript: ["CSCI 3230U"],
  SQL: ["CSCI 3030U"],
  JavaScript: ["CSCI 3230U"],
  "HTML/CSS": ["CSCI 3230U"],
  NumPy: ["CSCI 2000U"],
  Pandas: ["CSCI 2000U"],
  "Scikit-learn": ["CSCI 2000U"],
  PostgreSQL: ["CSCI 3030U"],
  Linux: ["CSCI 3310U", "CSCI 2050U"],
  Git: ["CSCI 2020U", "CSCI 3060U"],
  GitHub: ["CSCI 2020U", "CSCI 3060U"],
  UML: ["CSCI 2040U", "CSCI 2020U"],
  "REST APIs": ["CSCI 3230U", "CSCI 2020U"],
  "Next.js 16": ["CSCI 3230U"],
  "React 19": ["CSCI 3230U"],
  MDX: ["CSCI 3230U"],
  "Tailwind CSS v4": ["CSCI 3230U"],
  "Multi-Agent Systems": ["CSCI 2040U", "CSCI 2020U", "CSCI 3070U"],
  Flask: ["CSCI 2020U", "CSCI 3230U"],
  Docker: ["CSCI 2020U", "CSCI 3310U"],
};

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [selectedCourseCode, setSelectedCourseCode] = useState<string | null>(
    null
  );

  const handleSelectSkill = (skill: string) => {
    setSelectedCourseCode(null);
    setSelectedSkill((prev) => (prev === skill ? null : skill));
  };

  const handleSelectCourse = (courseCode: string) => {
    setSelectedSkill(null);
    setSelectedCourseCode((prev) => (prev === courseCode ? null : courseCode));
  };

  const relatedCourseCodes = selectedSkill
    ? COURSE_SKILL_MAP[selectedSkill] ?? []
    : selectedCourseCode
      ? [selectedCourseCode]
      : [];

  const relatedSkillsFromCourse = selectedCourseCode
    ? Object.entries(COURSE_SKILL_MAP)
        .filter(([, codes]) => codes.includes(selectedCourseCode))
        .map(([skill]) => skill)
    : [];

  const activeSkillsForProjects = selectedSkill
    ? [selectedSkill]
    : relatedSkillsFromCourse;

  const relatedProjects =
    activeSkillsForProjects.length > 0
      ? PROJECTS.filter((p) =>
          p.tags.some((t) =>
            activeSkillsForProjects.some(
              (skill) =>
                t.toLowerCase().includes(skill.toLowerCase()) ||
                skill.toLowerCase().includes(t.toLowerCase())
            )
          )
        )
      : [];

  const relatedCourses = VERIFIED_COURSEWORK.filter((c) =>
    relatedCourseCodes.includes(c.code)
  );

  const activeCourse = selectedCourseCode
    ? VERIFIED_COURSEWORK.find((c) => c.code === selectedCourseCode) ?? null
    : null;

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="py-12 sm:py-16 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <div className="space-y-8">
        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Coursework &amp; Technical Stack
          </h2>
          <p className="text-sm text-muted max-w-[65ch]">
            Ontario Tech University transcript grades paired with a
            bidirectional course-and-skill evidence tracer. Select any course or
            technology to inspect linked builds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Official Ontario Tech Transcript Table */}
          <div className="lg:col-span-5">
            <div className="pb-3 border-b border-border flex items-baseline justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Ontario Tech Transcript
                </h3>
                <p className="font-mono text-[11px] text-muted tabular-nums mt-0.5">
                  {PERSONAL_INFO.gpa} Cumulative GPA · 75 Earned Credits
                </p>
              </div>
              <a
                href={PERSONAL_INFO.transcriptPath}
                target="_blank"
                rel="noopener noreferrer"
                className="human-link font-mono text-xs text-foreground inline-flex items-center gap-1 shrink-0"
              >
                <span>PDF</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs tabular-nums">
                <caption className="visually-hidden">
                  Ontario Tech University Computer Science verified coursework and grades
                </caption>
                <thead>
                  <tr className="border-b border-border text-[11px] text-subtle">
                    <th scope="col" className="py-2 pr-3 font-medium">
                      Course
                    </th>
                    <th scope="col" className="py-2 pr-3 font-medium">
                      Title
                    </th>
                    <th scope="col" className="py-2 font-medium text-right">
                      Grade
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {VERIFIED_COURSEWORK.map((course) => {
                    const isHighlighted =
                      selectedCourseCode === course.code ||
                      relatedCourseCodes.includes(course.code);
                    const isInProgress = course.grade === "In Progress";
                    return (
                      <tr
                        key={course.code}
                        className={
                          isHighlighted
                            ? "bg-accent-soft transition-colors"
                            : "hover:bg-surface-subtle/60 transition-colors"
                        }
                      >
                        <td className="py-2 pr-3 font-mono text-[11px] text-subtle whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleSelectCourse(course.code)}
                            aria-pressed={selectedCourseCode === course.code}
                            className="text-left font-mono hover:text-accent cursor-pointer"
                          >
                            {course.code}
                          </button>
                        </td>
                        <td className="py-2 pr-3 text-foreground">
                          <button
                            type="button"
                            onClick={() => handleSelectCourse(course.code)}
                            aria-pressed={selectedCourseCode === course.code}
                            className="text-left hover:text-accent cursor-pointer"
                          >
                            {course.name}
                          </button>
                        </td>
                        <td className="py-2 text-right whitespace-nowrap">
                          {isInProgress ? (
                            <span className="text-[11px] text-subtle">
                              In Progress ({course.term})
                            </span>
                          ) : (
                            <span
                              className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded ${
                                course.highlight
                                  ? "text-accent bg-accent-soft"
                                  : "text-muted"
                              }`}
                            >
                              {course.grade}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: Hairline-Divided Interactive Skill Trace Matrix */}
          <div className="lg:col-span-7 space-y-5">
            <div className="border-y border-border divide-y divide-border">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.name}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-start"
                >
                  <div className="sm:col-span-5">
                    <h3 className="text-sm font-semibold text-foreground">
                      {group.name}
                    </h3>
                    <p className="text-xs text-muted mt-0.5 leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  <div className="sm:col-span-7 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => {
                      const isSelected = selectedSkill === skill;
                      const isLinkedFromCourse =
                        relatedSkillsFromCourse.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleSelectSkill(skill)}
                          className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-accent text-accent-foreground border-accent font-semibold"
                              : isLinkedFromCourse
                                ? "bg-accent-soft text-accent border-accent font-medium"
                                : "bg-surface text-foreground border-border hover:border-border-strong"
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Trace Output */}
            <div
              aria-live="polite"
              className="p-4 rounded-lg bg-surface border border-border"
            >
              {selectedSkill || activeCourse ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-foreground">
                      Evidence trace for{" "}
                      <span className="font-mono text-accent">
                        {selectedSkill ??
                          `${activeCourse?.code} ${activeCourse?.name}`}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSkill(null);
                        setSelectedCourseCode(null);
                      }}
                      className="font-mono text-xs text-muted hover:text-foreground cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>

                  {activeCourse && relatedSkillsFromCourse.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] text-subtle">
                        Mapped technologies
                      </div>
                      <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                        {relatedSkillsFromCourse.map((skill) => (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => handleSelectSkill(skill)}
                            className="px-2.5 py-1 rounded bg-surface-subtle border border-border text-foreground hover:border-accent cursor-pointer"
                          >
                            {skill}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {relatedProjects.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] text-subtle">
                        Applied in projects
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {relatedProjects.map((p) => (
                          <a
                            key={p.id}
                            href={`#project-${p.id}`}
                            onClick={() =>
                              window.dispatchEvent(
                                new CustomEvent("portfolio:select-project", {
                                  detail: { projectId: p.id },
                                })
                              )
                            }
                            className="btn-secondary px-3 py-1.5 text-xs"
                          >
                            <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                            <span>{p.title}</span>
                            <ArrowUpRight className="w-3 h-3 text-muted" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedSkill && relatedCourses.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] text-subtle">
                        Ontario Tech coursework
                      </div>
                      <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                        {relatedCourses.map((c) => (
                          <span
                            key={c.code}
                            className="px-2.5 py-1 rounded bg-surface-subtle border border-border text-foreground"
                          >
                            {c.code} {c.name} ({c.grade})
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {relatedProjects.length === 0 &&
                    relatedCourses.length === 0 &&
                    relatedSkillsFromCourse.length === 0 && (
                      <p className="text-xs text-muted">
                        Applied across Ontario Tech CS core labs and systems
                        engineering workflows.
                      </p>
                    )}
                </div>
              ) : (
                <p className="text-xs text-muted">
                  Select any course row on the left or technology chip above to
                  trace the linked builds and university coursework.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
