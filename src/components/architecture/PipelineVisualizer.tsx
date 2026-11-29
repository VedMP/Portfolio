"use client";

/**
 * @file PipelineVisualizer.tsx
 * @description Interactive 3-track systems architecture and stage trace simulator
 * (IBM RAG Pipeline, Multi-Agent Teacher-TA Loop, and C++ Memory & UML) with full
 * ARIA tablist keyboard navigation (ArrowLeft/ArrowRight/Home/End) and case-study deep links.
 */

import { useState, useRef } from "react";
import { Play, ChevronRight, RotateCcw, ArrowUpRight } from "lucide-react";

type ArchMode = "rag" | "multi-agent" | "cpp-memory";

const TRACK_PROJECT_ID: Record<ArchMode, string> = {
  rag: "smart-document-assistant",
  "multi-agent": "polyglot-tutor",
  "cpp-memory": "ea-sports-simulation",
};

const TRACK_KEYS: ArchMode[] = ["rag", "multi-agent", "cpp-memory"];

interface PipelineStage {
  id: string;
  step: string;
  name: string;
  component: string;
  contract: string;
  description: string;
  decisionNote: string;
  sampleInput: string;
  sampleOutput: string;
}

const TRACKS: Record<
  ArchMode,
  {
    label: string;
    context: string;
    queryPrompt: string;
    stages: PipelineStage[];
  }
> = {
  rag: {
    label: "IBM RAG Pipeline",
    context: "Smart Document Assistant · IBM Capstone (2026)",
    queryPrompt: "Query: “What is the chunk overlap policy in the indexing step?”",
    stages: [
      {
        id: "chunk",
        step: "01",
        name: "PDF Ingestion",
        component: "LangChain Splitter",
        contract: "Raw PDF → 1000-character chunks (100-character overlap)",
        description:
          "Extracts raw text from uploaded technical PDFs and splits along natural paragraph and sentence boundaries so dense definitions remain intact.",
        decisionNote:
          "100-character sliding overlap preserves context across chunk boundaries without inflating prompt token counts.",
        sampleInput: "PDF Stream: technical_spec.pdf (18 pages, 42,180 chars)",
        sampleOutput: "chunk_042 { len: 984 chars, overlap_prev: 100 chars }",
      },
      {
        id: "embed",
        step: "02",
        name: "Dense Embeddings",
        component: "IBM Slate-125m",
        contract: "Text chunk → Dense semantic embedding vector",
        description:
          "Encodes document chunks and incoming user questions into dense vectors using IBM's Slate-125m English retrieval model via watsonx.ai.",
        decisionNote:
          "Calibrated for technical English documentation and aligns tightly with IBM watsonx Granite instruction models.",
        sampleInput: "text: chunk_042 + query: \"chunk overlap policy\"",
        sampleOutput: "float32[768] vector (L2 normalized, norm=1.000)",
      },
      {
        id: "vectorstore",
        step: "03",
        name: "Local Vector Index",
        component: "ChromaDB (On-Disk)",
        contract: "Query vector → Top-k cosine-similar source chunks",
        description:
          "Persists embeddings locally in ChromaDB and retrieves the most semantically relevant passages at query time.",
        decisionNote:
          "Local on-disk storage avoids cloud vector DB egress fees and ensures private PDFs never leave the local workspace.",
        sampleInput: "chroma.similarity_search(query_vec, k=3)",
        sampleOutput: "top_k: [chunk_042 (0.89), chunk_043 (0.84), chunk_011 (0.76)]",
      },
      {
        id: "inference",
        step: "04",
        name: "Grounded Inference",
        component: "Granite-3.2-8b-instruct",
        contract: "Retrieved chunks + user question → Context-grounded answer",
        description:
          "Injects retrieved source passages into a constrained LangChain prompt template and renders answers interactively via Gradio.",
        decisionNote:
          "Constraining Granite-3.2-8b-instruct to cite retrieved passages prevents fabricated answers when a fact is missing from the PDF.",
        sampleInput: "PromptTemplate(context=[chunk_042..011], question)",
        sampleOutput:
          "\"Splits use 1000-char chunks with 100-char overlap\" [source: chunk_042]",
      },
    ],
  },
  "multi-agent": {
    label: "Multi-Agent Loop",
    context: "Polyglot Tutor · HackHive 2026 (36-Hour Sprint)",
    queryPrompt: "Request: POST /api/lesson { language: \"Spanish\", level: \"B1\", topic: \"Travel\" }",
    stages: [
      {
        id: "gateway",
        step: "01",
        name: "Flask REST Gateway",
        component: "Python / Flask",
        contract: "HTTP POST → Validated language (1 of 18) & learner level",
        description:
          "Sanitizes client requests from the React interface and routes validated lesson parameters into the multi-agent backend.",
        decisionNote:
          "Lightweight Flask routing kept iteration cycles fast so the team could ship a working 18-language MVP inside 36 hours.",
        sampleInput: "POST /api/lesson { lang: \"es\", level: \"B1\", topic: \"Transit\" }",
        sampleOutput: "ValidatedRequest(lang=\"es\", cefr=\"B1\", topic=\"Transit\")",
      },
      {
        id: "abc",
        step: "02",
        name: "Provider ABC",
        component: "Python abc.ABC",
        contract: "BaseLLMProvider → OpenAI / Gemini concrete drivers",
        description:
          "Encapsulates vendor SDK initialization behind an Abstract Base Class so downstream prompt chains stay provider-agnostic.",
        decisionNote:
          "Enabled hot-swapping between OpenAI and Gemini mid-hackathon when API quotas spiked, with zero route rewrites.",
        sampleInput: "BaseLLMProvider.generate_lesson(\"es\", \"B1\", \"Transit\")",
        sampleOutput: "Dispatched -> GeminiProvider (OpenAI quota fallback ready)",
      },
      {
        id: "teacher",
        step: "03",
        name: "Teacher Agent",
        component: "LangChain Generator",
        contract: "Language + level + topic → Draft curriculum payload",
        description:
          "Generates tailored conversational dialogue, grammar explanations, and vocabulary drills across 18 supported languages.",
        decisionNote:
          "Isolating generation lets the Teacher agent optimize for natural phrasing while leaving strict auditing to a second pass.",
        sampleInput: "CurriculumChain(lang=\"es\", cefr=\"B1\", topic=\"Transit\")",
        sampleOutput: "draft { dialogue: 6 turns, drills: 3, grammar_notes: 2 }",
      },
      {
        id: "ta",
        step: "04",
        name: "TA Auditor Loop",
        component: "Verification Agent",
        contract: "Draft lesson → Grammar & level check → Revise or Emit",
        description:
          "Independently evaluates the Teacher's draft for grammatical accuracy and proficiency fit before emitting JSON to the client.",
        decisionNote:
          "Separating generation from verification counters single-pass confirmation bias and catches subtle translation drift.",
        sampleInput: "ta_auditor.audit_grammar_and_level(draft, target=\"B1\")",
        sampleOutput: "AuditResult { passed: true, cefr_fit: \"B1\", emit_json: 200 OK }",
      },
    ],
  },
  "cpp-memory": {
    label: "C++ Memory & UML",
    context: "EA Sports College Football Simulation · Forage (Oct 2025)",
    queryPrompt: "Task: Refactor roster entity storage for cache-local per-frame traversal",
    stages: [
      {
        id: "spec",
        step: "01",
        name: "Feature Proposal",
        component: "Technical Design Doc",
        contract: "Subsystem requirements → Concrete object behavior spec",
        description:
          "Scoped gameplay feature requirements and documented interfaces before modifying the existing C++ simulation codebase.",
        decisionNote:
          "Writing explicit contracts upfront prevented mismatched assumptions across interacting game objects.",
        sampleInput: "Subsystem brief: College Football dynamic roster attributes",
        sampleOutput: "Feature spec: immutable player IDs + hot attribute fields",
      },
      {
        id: "uml",
        step: "02",
        name: "UML Architecture",
        component: "Class & Ownership Map",
        contract: "Domain entities → Inheritance & composition diagram",
        description:
          "Modeled class hierarchies, associations, and ownership boundaries using technical UML diagrams.",
        decisionNote:
          "Favoring clean composition over deep inheritance trees kept entity behaviors modular and testable.",
        sampleInput: "Entity relationship analysis (Player, RosterBuffer, StatBlock)",
        sampleOutput: "UML Composition: RosterBuffer owns contiguous PlayerAttributeBlock[]",
      },
      {
        id: "audit",
        step: "03",
        name: "Memory Audit",
        component: "Allocation & Layout Review",
        contract: "Legacy collections → Identified fragmentation hotspots",
        description:
          "Inspected object storage patterns for unnecessary dynamic allocations, padding bloat, and pointer chasing.",
        decisionNote:
          "Eliminating hidden reallocations matters directly in real-time game loops where frame-time spikes degrade responsiveness.",
        sampleInput: "Inspect legacy pointer-based list (85 players/roster)",
        sampleOutput: "Found: 85 separate heap allocs + 8B/node pointer overhead",
      },
      {
        id: "refactor",
        step: "04",
        name: "Contiguous Refactor",
        component: "C++ std::vector / Structs",
        contract: "Packed structs + reserve() → Cache-friendly traversal",
        description:
          "Replaced inefficient containers with contiguous value-type layouts and pre-reserved buffer capacities.",
        decisionNote:
          "Tighter memory layout improves CPU cache locality and lowers peak heap overhead without sacrificing readability.",
        sampleInput: "RosterBuffer(85) -> entries_.reserve(85); emplace_player(...)",
        sampleOutput: "1 contiguous allocation (1,360 B) · 4 entities / 64 B cache line",
      },
    ],
  },
};

export default function PipelineVisualizer() {
  const [mode, setMode] = useState<ArchMode>("rag");
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const tabRefs = useRef<Record<ArchMode, HTMLButtonElement | null>>({
    rag: null,
    "multi-agent": null,
    "cpp-memory": null,
  });

  const track = TRACKS[mode];
  const activeStage = track.stages[selectedStageIndex] || track.stages[0];
  const linkedProjectId = TRACK_PROJECT_ID[mode];

  const handleModeChange = (nextMode: ArchMode) => {
    setMode(nextMode);
    setSelectedStageIndex(0);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") {
      nextIdx = (idx + 1) % TRACK_KEYS.length;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + TRACK_KEYS.length) % TRACK_KEYS.length;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = TRACK_KEYS.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const nextKey = TRACK_KEYS[nextIdx];
      handleModeChange(nextKey);
      tabRefs.current[nextKey]?.focus();
    }
  };

  const handleStepNext = () => {
    setSelectedStageIndex((prev) => (prev + 1) % track.stages.length);
  };

  const handleStageKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setSelectedStageIndex((idx + 1) % track.stages.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSelectedStageIndex(
        (idx - 1 + track.stages.length) % track.stages.length
      );
    }
  };

  return (
    <section
      id="architecture"
      tabIndex={-1}
      className="py-12 sm:py-16 border-b border-border scroll-mt-20 focus:outline-none"
    >
      <div className="space-y-6">
        {/* Section Header + Track Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Systems Architecture &amp; Live Trace Simulator
            </h2>
            <p className="text-sm text-muted">
              {track.context} — inspect stage data contracts, trade-offs, and
              sample execution payloads.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="System architecture tracks"
            className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-surface-subtle border border-border shrink-0"
          >
            {TRACK_KEYS.map((key, idx) => {
              const isSelected = mode === key;
              return (
                <button
                  key={key}
                  ref={(el) => {
                    tabRefs.current[key] = el;
                  }}
                  id={`arch-tab-${key}`}
                  type="button"
                  role="tab"
                  tabIndex={isSelected ? 0 : -1}
                  aria-selected={isSelected}
                  aria-controls={`arch-panel-${key}`}
                  onClick={() => handleModeChange(key)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-surface text-foreground border border-border shadow-xs"
                      : "text-muted hover:text-foreground border border-transparent"
                  }`}
                >
                  {TRACKS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Workbench Container */}
        <div
          id={`arch-panel-${mode}`}
          role="tabpanel"
          aria-labelledby={`arch-tab-${mode}`}
          className="rounded-xl border border-border bg-surface overflow-hidden"
        >
          {/* Simulator Control Bar */}
          <div className="px-4 sm:px-5 py-3 border-b border-border bg-surface-subtle flex flex-wrap items-center justify-between gap-3">
            <div className="font-mono text-xs text-foreground truncate">
              {track.queryPrompt}
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={`#project-${linkedProjectId}`}
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("portfolio:select-project", {
                      detail: { projectId: linkedProjectId },
                    })
                  )
                }
                className="btn-secondary px-2.5 py-1 text-xs"
              >
                <span>Case Study &amp; Code</span>
                <ArrowUpRight className="w-3 h-3 text-muted" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleStepNext}
                className="btn-primary px-3 py-1 text-xs"
              >
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>
                  {selectedStageIndex < track.stages.length - 1
                    ? "Step Next Stage"
                    : "Replay Stage 01"}
                </span>
                <ChevronRight className="w-3 h-3" aria-hidden="true" />
              </button>
              {selectedStageIndex > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedStageIndex(0)}
                  aria-label="Reset pipeline trace to stage 1"
                  className="btn-secondary p-1.5 text-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* 4-Stage Horizontal Sequencer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border border-b border-border">
            {track.stages.map((stage, idx) => {
              const isSelected = idx === selectedStageIndex;
              return (
                <button
                  key={`${mode}-${stage.id}`}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStageIndex(idx)}
                  onKeyDown={(e) => handleStageKeyDown(e, idx)}
                  className={`p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-accent-soft"
                      : "bg-surface hover:bg-surface-subtle/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`font-mono text-[11px] font-semibold tabular-nums ${
                        isSelected ? "text-accent" : "text-subtle"
                      }`}
                    >
                      Stage {stage.step}
                    </span>
                    {isSelected && (
                      <span className="font-mono text-[10px] font-medium text-accent">
                        Active
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {stage.name}
                  </div>
                  <div className="font-mono text-[11px] text-muted mt-0.5 truncate">
                    {stage.component}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Specification & Trace Inspector */}
          <div className="p-5 sm:p-6 bg-background">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-foreground">
                  Data Contract &amp; Behavior
                </div>
                <div className="py-2 px-3 rounded-md bg-surface border border-border font-mono text-xs text-foreground overflow-x-auto">
                  {activeStage.contract}
                </div>
                <p className="text-xs sm:text-[13.5px] text-muted leading-relaxed pt-1">
                  {activeStage.description}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-foreground">
                  Engineering Trade-Off &amp; Stage I/O
                </div>
                <p className="text-xs sm:text-[13.5px] text-muted leading-relaxed">
                  {activeStage.decisionNote}
                </p>

                <pre
                  role="region"
                  aria-label={`${track.label} stage ${activeStage.step} sample input and output`}
                  tabIndex={0}
                  className="mt-2 p-3 rounded-md border font-mono text-[11px] space-y-1 overflow-x-auto whitespace-pre-wrap"
                  style={{
                    backgroundColor: "var(--code-bg)",
                    color: "var(--code-fg)",
                    borderColor: "var(--code-border)",
                  }}
                >
                  <code>
                    <span className="opacity-65">IN  → </span>
                    <span>{activeStage.sampleInput}</span>
                    {"\n"}
                    <span className="text-accent">OUT ← </span>
                    <span>{activeStage.sampleOutput}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
