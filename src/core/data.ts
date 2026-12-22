/**
 * @file data.ts
 * @description Centralized, factually verified data repository for Ved Patel.
 * 100% aligned with official Resume, Ontario Tech University Transcript, and SEER Lab profile:
 * - Cumulative GPA: 3.97 / 4.3 (75 earned credit hours)
 * - President's List (Fall 2023, Winter 2024, Fall 2024, Winter 2025) & Dean's List (Fall 2025)
 * - Honours Thesis Researcher, SEER Lab (sqrlab.ca), supervised by Dr. Jeremy Bradbury & Dr. Christopher Collins
 * - Smart Document Assistant (IBM Capstone — 1000-char chunks, 100-char overlap)
 * - Polyglot Tutor (HackHive 2026 — 18 languages, 36-hour sprint)
 * - Electronic Arts Software Engineering Job Simulation (Forage, Oct 2025 — C++, UML, Memory Optimization)
 * - vedpatel.ca Edge Architecture (Next.js 16 Static Export + Cloudflare Pages V8 Functions + Turnstile + cloudflare:email)
 * - IBM Generative AI Engineering Professional Certificate (Coursera / IBM, 2026)
 */

import {
  Project,
  ExperienceItem,
  SkillGroup,
  CourseItem,
  CertificateItem,
} from "./types";

export const PERSONAL_INFO = {
  name: "Ved Patel",
  fullName: "Ved M. Patel",
  role: "2027 New-Grad AI / ML & Software Engineer",
  headline: "2027 New-Grad AI & Software Engineering · Honours CS @ Ontario Tech",
  subheadline:
    "Honours Computer Science student & SEER Lab Honours Thesis researcher at Ontario Tech University (3.97/4.3 GPA) targeting 2027 New-Grad AI / ML and Software Engineering roles—building multi-agent systems, grounded RAG pipelines, and memory-conscious C++ and edge software.",
  bioDetail:
    "My coursework sits close to the metal—A+ marks in Systems Programming, Computer Architecture, Data Structures, and Software Design—and my research and builds apply that discipline to applied AI: an Honours Thesis on multi-agent AI for code comprehension at SEER Lab, semantic PDF retrieval with IBM watsonx.ai & ChromaDB, an 18-language multi-agent tutor built in 36 hours, and C++ memory optimization.",
  location: "Scarborough / Oshawa, ON, Canada",
  shortLocation: "Scarborough / GTA, ON",
  institution: "Ontario Tech University",
  degree: "Honours Bachelor of Science in Computer Science",
  gpa: "3.97 / 4.3",
  academicStanding: "4× President's List (2023–25) · Dean's List (Fall 2025)",
  availability:
    "2027 New-Grad AI / ML & Software Engineering · Starting April / May 2027",
  graduation: "April 2027",
  email: "vedmpatel2005@gmail.com",
  phone: "+1 (647) 771-7973",
  resumePath: "/Ved_Patel_Resume.pdf",
  transcriptPath: "/Ved_Patel_Transcript.pdf",
  socials: {
    github: "https://github.com/VedMP",
    githubAcademic: "https://github.com/VedPatel169",
    linkedin: "https://www.linkedin.com/in/ved-patel-cs/",
  },
} as const;

export const PROJECTS: Project[] = [
  {
    id: "honours-thesis",
    slug: "honours-thesis",
    caseStudySlug: "honours-thesis",
    number: "01",
    year: "2026–2027",
    title: "Multi-Agent AI for Code Comprehension",
    subtitle: "Honours B.Sc. Thesis · SEER Lab @ Ontario Tech University",
    context:
      "Undergraduate Honours Thesis conducted in the Software Engineering & Education Research Lab (SEER Lab) under the supervision of Dr. Jeremy Bradbury and Dr. Christopher Collins.",
    problem:
      "Conversational and AI-assisted 'vibe coding' workflows accelerate code generation, but passive acceptance of single-shot completions erodes developers' mental models—leaving engineers unable to reason about invariants, control flow, or failure modes when debugging or extending unfamiliar code.",
    solution:
      "Designing a multi-agent AI architecture that separates structural codebase analysis from pedagogical comprehension scaffolding and verification checks, guiding developers to interrogate architecture, data flow, and edge cases rather than blindly accepting generated patches.",
    architecture: {
      pipeline: [
        "Repository ingestion and structural AST / dependency-boundary decomposition",
        "Context-indexing agent extracting module responsibilities, state transitions, and call paths",
        "Pedagogical scaffolding agent generating targeted comprehension checkpoints instead of answer dumps",
        "Verification agent auditing developer explanations against concrete source symbols and invariants",
        "Empirical evaluation protocol measuring comprehension depth against single-pass LLM baselines",
      ],
      keyDecisions: [
        "Separating structural code inspection from comprehension questioning prevents a single prompt from collapsing into generic summarization",
        "Grounding every explanation prompt in concrete symbols and control-flow paths keeps feedback verifiable against the underlying repository",
        "Structuring evaluation inside SEER Lab pairs software engineering analysis with evidence-backed CS education methodology",
      ],
      modelsOrEmbeddings: [
        "Multi-Agent LLM Orchestration",
        "AST / Structural Context Retrieval",
      ],
      backendFramework: "Python / Multi-Agent Orchestration",
    },
    tradeoffs: [
      {
        decision: "Role-specialized multi-agent pipeline over single-prompt code explanation",
        rationale:
          "Decoupling symbol retrieval, scaffolding generation, and explanation verification mitigates confirmation bias and keeps prompts auditable.",
        alternativeConsidered:
          "Single-pass chat assistant summarizing files on demand (lower latency, but encourages passive reading without active comprehension checks).",
      },
      {
        decision: "Targeted architectural interrogation over full-file prose dumps",
        rationale:
          "Focuses developer attention on high-leverage coupling points, invariants, and edge cases rather than verbose line-by-line narration.",
        alternativeConsidered:
          "Static auto-generated docstrings detached from interactive debugging or modification tasks.",
      },
    ],
    metrics: [
      { label: "Lab", value: "SEER Lab", detail: "Ontario Tech University" },
      { label: "Supervisors", value: "Bradbury · Collins", detail: "Honours Thesis" },
      { label: "Focus", value: "Multi-Agent", detail: "Code comprehension" },
    ],
    codeSnippet: {
      title: "Multi-Agent Comprehension Checkpoint Contract",
      language: "python",
      description:
        "Decoupled structural analysis, pedagogical checkpointing, and mental-model verification stages.",
      code: `from dataclasses import dataclass

@dataclass(frozen=True)
class CodeArtifact:
    module_path: str
    symbols: list[str]
    invariants: list[str]

class ComprehensionPipeline:
    """Separates structural codebase grounding from pedagogical verification."""
    def __init__(self, analyst_agent, scaffold_agent, verifier_agent):
        self.analyst = analyst_agent
        self.scaffold = scaffold_agent
        self.verifier = verifier_agent

    def run_checkpoint(self, artifact: CodeArtifact, user_explanation: str) -> dict:
        focus = self.analyst.extract_critical_paths(artifact)
        prompt = self.scaffold.build_checkpoint(focus)
        audit = self.verifier.verify_mental_model(artifact, focus, user_explanation)
        return {"checkpoint": prompt, "audit": audit}`,
    },
    tags: [
      "Python",
      "Multi-Agent Systems",
      "LLM Orchestration",
      "Program Comprehension",
      "Software Engineering Research",
    ],
    category: "AI & Systems",
    liveUrl: "https://sqrlab.ca",
    featured: true,
    visualType: "multi-agent-comprehension",
  },
  {
    id: "smart-document-assistant",
    slug: "smart-document-assistant",
    caseStudySlug: "smart-document-assistant",
    number: "02",
    year: "2026",
    title: "Smart Document Assistant",
    subtitle: "IBM Generative AI Engineering Capstone",
    context:
      "Capstone engineering build for the IBM Generative AI Engineering Professional Certificate.",
    problem:
      "Long technical PDFs contain dense, proprietary definitions that off-the-shelf LLMs routinely fabricate or misquote when queried directly without grounded document retrieval.",
    solution:
      "Engineered a Retrieval-Augmented Generation (RAG) Q&A workbench using LangChain, IBM Slate-125m embeddings, local ChromaDB vector persistence, and watsonx.ai Granite-3.2-8b-instruct behind an interactive Gradio UI.",
    architecture: {
      pipeline: [
        "Real-time PDF upload and text extraction in Gradio",
        "LangChain RecursiveCharacterTextSplitter (1000-character chunks, 100-character overlap)",
        "Dense vector embedding via IBM Slate-125m-English",
        "Local ChromaDB persistent vector indexing & semantic similarity search",
        "Constrained grounding prompt injection with Granite-3.2-8b-instruct",
      ],
      keyDecisions: [
        "1000-character chunking with 100-character overlap preserves cross-sentence definitions without diluting vector similarity",
        "Local ChromaDB persistence keeps proprietary PDFs on-disk and eliminates third-party vector SaaS egress",
        "Explicit grounding prompt templates constrain Granite-3.2-8b-instruct to answer strictly from retrieved passages",
      ],
      modelsOrEmbeddings: [
        "granite-3-2-8b-instruct (IBM watsonx.ai)",
        "slate-125m-english (IBM watsonx.ai)",
      ],
      vectorStore: "ChromaDB",
      backendFramework: "Python / LangChain / Gradio",
    },
    tradeoffs: [
      {
        decision: "Local ChromaDB persistence over managed cloud vector DBs",
        rationale:
          "Removes network egress overhead and API billing while keeping uploaded user documents strictly local during inference.",
        alternativeConsidered:
          "Hosted vector services (Pinecone / Weaviate) introducing external storage latency and vendor setup.",
      },
      {
        decision: "1000-char chunks with 100-char overlap over fixed unpadded splits",
        rationale:
          "Prevents technical concepts and equations from getting severed mid-sentence at chunk boundaries.",
        alternativeConsidered:
          "Small 256-char splits (fragmented context) or whole-page chunks (noisy cosine matches).",
      },
    ],
    metrics: [
      { label: "Chunk Window", value: "1000 / 100", detail: "Chars per chunk / overlap" },
      { label: "LLM + Embedder", value: "Granite + Slate", detail: "IBM watsonx.ai stack" },
      { label: "Vector Index", value: "ChromaDB", detail: "Local persistent store" },
    ],
    codeSnippet: {
      title: "LangChain Chunking, Slate-125m Embeddings & ChromaDB Retrieval",
      language: "python",
      description:
        "Document ingestion and grounded retrieval pipeline pairing IBM watsonx.ai Slate-125m embeddings with persistent ChromaDB storage.",
      code: `from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_ibm import WatsonxEmbeddings, WatsonxLLM

# Split PDF into 1000-char chunks with 100-char overlap for context retention
splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=100,
)
chunks = splitter.split_documents(pdf_documents)

# IBM Slate-125m dense embeddings + local ChromaDB vector store
embeddings = WatsonxEmbeddings(
    model_id="ibm/slate-125m-english-rtrvr",
    url="https://us-south.ml.cloud.ibm.com",
    project_id=WATSONX_PROJECT_ID,
)
vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embeddings,
    persist_directory="./chroma_db",
)`,
    },
    tags: ["Python", "LangChain", "IBM watsonx.ai", "ChromaDB", "Gradio", "RAG"],
    category: "AI & Systems",
    githubUrl:
      "https://github.com/VedMP/IBM-Generative-AI-Engineering-Capstone-Project-Ved-Patel",
    featured: true,
    image: "/projects/QA_bot.png",
    visualType: "image",
  },
  {
    id: "polyglot-tutor",
    slug: "polyglot-tutor",
    caseStudySlug: "polyglot-tutor",
    number: "03",
    year: "Jan 2026",
    title: "Polyglot Tutor",
    subtitle: "HackHive 2026 · 36-Hour Hackathon MVP",
    context:
      "Built during HackHive 2026 hosted by the Ontario Tech University Computer Science Club.",
    problem:
      "Single-pass AI language tutors frequently drift in grammar accuracy or target proficiency level, while hardcoded SDK calls couple application routes tightly to one model vendor.",
    solution:
      "Architected the Python Flask backend and LLM orchestration layer for a language learning platform supporting 18 languages. Paired an Abstract Base Class provider layer with a two-stage Teacher–TA LangChain verification loop to audit lessons before client delivery.",
    architecture: {
      pipeline: [
        "React client submits target language (1 of 18), proficiency level, and topic",
        "Flask REST API validates and sanitizes request parameters",
        "Python ABC provider interface dispatches to OpenAI or Gemini drivers",
        "Primary Teacher agent drafts structured drills and dialogue",
        "Secondary LangChain TA auditor checks grammar and level alignment before emission",
      ],
      keyDecisions: [
        "Python Abstract Base Classes decouple curriculum prompts from vendor-specific OpenAI and Gemini SDKs",
        "Two-agent Teacher–TA verification loop catches grammar slips before responses reach the learner",
        "Lightweight Flask REST routes enabled shipping a complete 18-language MVP inside a 36-hour hackathon sprint",
      ],
      modelsOrEmbeddings: ["OpenAI API", "Gemini API", "LangChain Orchestration"],
      backendFramework: "Python / Flask",
    },
    tradeoffs: [
      {
        decision: "Dual-agent Teacher–TA audit over single-prompt self-check",
        rationale:
          "Separating lesson generation from grammatical verification reduces confirmation bias and level drift.",
        alternativeConsidered:
          "Single-pass prompt generation (faster latency, but noticeably higher grammatical error rate).",
      },
      {
        decision: "Abstract Base Class (abc.ABC) provider layer",
        rationale:
          "Allowed hot-swapping between OpenAI and Gemini mid-hackathon when rate limits spiked without refactoring routes.",
        alternativeConsidered:
          "Direct vendor SDK calls embedded inside Flask endpoints.",
      },
    ],
    metrics: [
      { label: "Languages", value: "18", detail: "LLM-orchestrated lesson tracks" },
      { label: "Build Sprint", value: "36 Hours", detail: "HackHive 2026 MVP" },
      { label: "Verification", value: "2-Agent", detail: "Teacher + TA audit loop" },
    ],
    codeSnippet: {
      title: "Provider ABC & Teacher–TA Verification Loop",
      language: "python",
      description:
        "Decoupled LLM provider contract enabling runtime failover alongside autonomous lesson verification.",
      code: `from abc import ABC, abstractmethod

class BaseLLMProvider(ABC):
    """Unified interface decoupling prompts from vendor SDKs."""
    @abstractmethod
    def generate_lesson(self, lang: str, level: str, topic: str) -> dict:
        pass

class VerificationLoop:
    def __init__(self, teacher: BaseLLMProvider, ta_auditor: BaseLLMProvider):
        self.teacher = teacher
        self.ta_auditor = ta_auditor

    def run(self, lang: str, level: str, topic: str) -> dict:
        draft = self.teacher.generate_lesson(lang, level, topic)
        audit = self.ta_auditor.audit_grammar_and_level(draft, level)
        if not audit.get("passed"):
            return self.teacher.revise(draft, audit.get("feedback", ""))
        return draft`,
    },
    tags: [
      "Python",
      "Flask",
      "LangChain",
      "OpenAI API",
      "Gemini API",
      "REST APIs",
      "React",
    ],
    category: "AI & Systems",
    githubUrl: "https://github.com/PolygotTutor/PolyglotTutor/tree/develop",
    featured: true,
    image: "/projects/Polyglot_Tutor.png",
    visualType: "image",
  },
  {
    id: "ea-sports-simulation",
    slug: "ea-sports-simulation",
    number: "04",
    year: "Oct 2025",
    title: "EA Sports C++ Feature & Memory Optimization",
    subtitle: "Electronic Arts Software Engineering Simulation (Forage)",
    context:
      "Completed the EA Sports College Football engineering job simulation focused on C++ architecture, UML modeling, and codebase memory efficiency.",
    problem:
      "Large game subsystems accumulate redundant heap allocations, fragmented object layouts, and unclear class inheritance boundaries that degrade frame stability and maintainability.",
    solution:
      "Authored a technical feature proposal and UML class diagram modeling entity relationships and inheritance hierarchies, then audited and refactored the C++ codebase to replace inefficient collections with tighter, cache-friendly data structures.",
    architecture: {
      pipeline: [
        "Requirements analysis & technical feature specification for College Football subsystem",
        "UML class diagram modeling inheritance, composition, and ownership boundaries",
        "C++ feature implementation aligned with existing engine interfaces",
        "Memory profiling to pinpoint redundant allocations and layout inefficiencies",
        "Data structure refactoring with contiguous storage and explicit capacity reservation",
      ],
      keyDecisions: [
        "Designed UML ownership contracts before writing C++ headers to avoid tangled inheritance trees",
        "Replaced scattered heap allocations with contiguous structs and pre-reserved vectors to reduce memory churn",
        "Validated changes with disciplined Git branching and incremental diff reviews",
      ],
      backendFramework: "C++ / UML / Git",
    },
    tradeoffs: [
      {
        decision: "Contiguous value-type storage over pointer-heavy linked structures",
        rationale:
          "Eliminates pointer chasing and improves CPU cache locality during per-frame roster and attribute traversals.",
        alternativeConsidered:
          "Dynamic pointer lists allowing O(1) mid-list splice at the expense of severe cache misses.",
      },
      {
        decision: "Explicit composition over deep multi-level inheritance",
        rationale:
          "Keeps player and feature behaviors modular in UML without introducing fragile base-class coupling.",
        alternativeConsidered:
          "Monolithic base entity hierarchy combining unrelated game behaviors.",
      },
    ],
    metrics: [
      { label: "Language", value: "C++", detail: "Systems & OOP feature build" },
      { label: "Design Spec", value: "UML", detail: "Class & inheritance modeling" },
      { label: "Optimization", value: "Memory", detail: "Tighter data structures" },
    ],
    codeSnippet: {
      title: "Contiguous C++ Entity Layout & Capacity Reservation",
      language: "cpp",
      description:
        "Tightly packed struct layout and explicit vector reservation pattern minimizing heap fragmentation and mid-frame reallocations.",
      code: `#include <cstdint>
#include <vector>

struct PlayerAttributeBlock {
    uint32_t player_id;
    float    speed_rating;
    float    stamina_ratio;
    uint16_t position_code;
    uint16_t status_flags;
};

class RosterBuffer {
public:
    explicit RosterBuffer(std::size_t expected_players) {
        entries_.reserve(expected_players); // Prevent repeated reallocations
    }

    void emplace_player(uint32_t id, float speed, float stamina, uint16_t pos) {
        entries_.push_back(PlayerAttributeBlock{id, speed, stamina, pos, 0});
    }

private:
    std::vector<PlayerAttributeBlock> entries_;
};`,
    },
    tags: ["C++", "UML", "Data Structures", "OOP", "Git"],
    category: "Systems & C++",
    githubUrl: "https://github.com/VedMP",
    featured: true,
    visualType: "cpp-memory",
  },
  {
    id: "portfolio-edge-architecture",
    slug: "portfolio-edge-architecture",
    number: "05",
    year: "2026",
    title: "vedpatel.ca Edge Architecture",
    subtitle: "Cloudflare Pages · Next.js 16 Static Export, Turnstile & cloudflare:email",
    context:
      "Production personal engineering site engineered for fast global delivery, fail-closed edge contact delivery, strict browser security policies, and MDX technical case studies.",
    problem:
      "Typical student portfolios ship bloated client bundles, unhardened headers, and broken or leaky contact forms that either drop messages silently or rely on third-party email SaaS keys.",
    solution:
      "Built a statically exported Next.js 16 + React 19 + MDX application deployed on Cloudflare Pages with a fail-closed V8 Edge Function (/api/contact) enforcing Turnstile hostname-pinned verification and native Cloudflare send_email (cloudflare:email) delivery, hardened CSP/HSTS/COOP/CORP headers, and an ATS print resume stylesheet.",
    architecture: {
      pipeline: [
        "Next.js 16 static export (output: export) + @next/mdx case studies with React Compiler",
        "Self-hosted Geist typography bundled cleanly under strict font-src 'self' CSP",
        "Cloudflare Pages global CDN with _headers (HSTS, Turnstile-scoped CSP, immutable /_next/static/*)",
        "Serverless Cloudflare Edge Function (/functions/api/contact.ts) on V8 isolates",
        "Strict origin + Sec-Fetch-Site isolation, 10 KB cap, Turnstile siteverify, and native cloudflare:email dispatch",
      ],
      keyDecisions: [
        "Static export + Edge Function achieves near-instant CDN delivery without maintaining an always-on Node server",
        "Fail-closed Cloudflare Turnstile verification with hostname pinning plus honeypot short-circuit stops automated spam without third-party email keys",
        "Strict RFC 2822 header CRLF stripping and RFC 2047 subject encoding prevent header injection and preserve international Unicode names",
      ],
      backendFramework: "Cloudflare V8 Edge Runtime + cloudflare:email",
    },
    tradeoffs: [
      {
        decision: "Static export + Cloudflare V8 Edge Function over full SSR",
        rationale:
          "Zero server maintenance, instant global caching, and isolated serverless intake strictly where dynamic POST handling is needed.",
        alternativeConsidered:
          "Always-on SSR server adding cold starts and hosting overhead for static portfolio and MDX content.",
      },
      {
        decision: "Native Cloudflare send_email binding + Turnstile over third-party mail SaaS",
        rationale:
          "Eliminates external API keys and third-party egress while pinning destination_address directly in Cloudflare's binding layer.",
        alternativeConsidered:
          "Third-party transactional email APIs requiring extra API key management and external vendor accounts.",
      },
    ],
    metrics: [
      { label: "Delivery", value: "Static + V8", detail: "Cloudflare Edge" },
      { label: "Intake", value: "Turnstile + Email", detail: "Native cloudflare:email" },
      { label: "Headers", value: "CSP + HSTS", detail: "COOP / CORP / Nosniff" },
    ],
    codeSnippet: {
      title: "Fail-Closed Edge Contact Intake (/api/contact)",
      language: "typescript",
      description:
        "V8 Edge Function enforcing origin & Fetch Metadata isolation, 10 KB byte caps, honeypot short-circuit, Turnstile hostname verification, and RFC 2822 cloudflare:email dispatch.",
      code: `import { EmailMessage } from "cloudflare:email";

export async function onRequestPost(context: { request: Request; env?: ContactEnv }) {
  const { request, env } = context;
  const origin = request.headers.get("origin");
  if ((origin && !isOriginAllowed(origin, request.url, env)) || isCrossSiteWithoutAllowedOrigin(request, env)) {
    return jsonResponse({ success: false, code: "FORBIDDEN_ORIGIN" }, 403, headers);
  }

  if (!env?.TURNSTILE_SECRET_KEY?.trim() || typeof env?.CONTACT_EMAIL?.send !== "function") {
    return jsonResponse({ success: false, code: "SERVICE_UNAVAILABLE" }, 503, headers);
  }

  const verified = await verifyTurnstileToken(token, request, env);
  if (!verified) {
    return jsonResponse({ success: false, code: "TURNSTILE_FAILED" }, 403, headers);
  }
  const msg = new EmailMessage("contact@vedpatel.ca", "vedmpatel2005@gmail.com", rawMime);
  await env.CONTACT_EMAIL.send(msg);
  return jsonResponse({ success: true }, 200, headers);
}`,
    },
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "MDX",
      "Cloudflare Pages",
      "Edge Functions",
    ],
    category: "Full Stack & Edge",
    githubUrl: "https://github.com/VedMP/Portfolio",
    liveUrl: "https://vedpatel.ca",
    featured: true,
    image: "/projects/Portfolio.png",
    visualType: "edge-topology",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "seer-lab-thesis",
    type: "research",
    title: "Undergraduate Honours Thesis Researcher (Multi-Agent AI & Code Comprehension)",
    institution: "SEER Lab — Ontario Tech University",
    institutionUrl: "https://sqrlab.ca",
    location: "Oshawa, ON, Canada",
    period: "2026 – Present",
    metrics: "Supervised by Dr. Jeremy Bradbury & Dr. Christopher Collins",
    highlights: [
      "Conducting Honours B.Sc. thesis research in the Software Engineering & Education Research Lab (SEER Lab) on multi-agent AI systems and program comprehension in AI-assisted coding workflows.",
      "Investigating how specialized agent architectures can scaffold developer mental models, invariant reasoning, and code verification compared to single-shot LLM generation.",
      "Designing reproducible multi-agent pipelines and evaluation protocols grounded in empirical software engineering and CS education methodology.",
    ],
    skills: [
      "Python",
      "Multi-Agent Systems",
      "LLM Orchestration",
      "Program Comprehension",
      "Software Engineering Research",
    ],
  },
  {
    id: "ontario-tech-cs",
    type: "education",
    title: "Honours Bachelor of Science in Computer Science",
    institution: "Ontario Tech University",
    institutionUrl: "https://ontariotechu.ca",
    location: "Oshawa, ON, Canada",
    period: "Sep 2023 – April 2027 (Expected)",
    metrics: "3.97 / 4.3 GPA · 4× President's List · Dean's List",
    highlights: [
      "Earned President's List honours across four consecutive semesters (Fall 2023 – Winter 2025) and Dean's List standing in Fall 2025 across 75 earned credit hours.",
      "Achieved A+ grades in Systems Programming, Data Structures, Computer Architecture I, Software Design & Analysis, Software Systems Dev. & Integration, and Scientific Data Analysis.",
      "Completed upper-year studies in Analysis & Design of Algorithms (A-), Computer Graphics & Visualization (A), Database Systems, Software Quality Assurance, and Web Development.",
    ],
    skills: [
      "Python",
      "C++",
      "Java",
      "SQL",
      "Systems Programming",
      "Data Structures",
      "Algorithms",
      "SQA",
    ],
  },
  {
    id: "hackhive-2026",
    type: "hackathon",
    title: "Backend & AI Orchestration Engineer — HackHive 2026",
    institution: "Ontario Tech University CS Club",
    institutionUrl: "https://www.otucsclub.dev/",
    location: "Oshawa, ON, Canada",
    period: "January 2026 · 36-Hour Sprint",
    metrics: "18 Languages · 36-Hour MVP",
    highlights: [
      "Architected the Python Flask backend for Polyglot Tutor, generating interactive language lessons across 18 languages via structured LLM orchestration.",
      "Implemented an Abstract Base Class provider interface and a two-agent Teacher–TA verification loop to decouple model vendors and catch grammatical drift.",
      "Integrated external REST APIs for real-time learner feedback loops and shipped a working end-to-end MVP within 36 hours.",
    ],
    skills: ["Python", "Flask", "LangChain", "OpenAI API", "Gemini API", "REST APIs", "Git"],
  },
  {
    id: "ea-simulation-2025",
    type: "simulation",
    title: "Software Engineering Job Simulation (EA Sports College Football)",
    institution: "Electronic Arts (via Forage)",
    institutionUrl: "https://www.theforage.com/",
    location: "Remote · Technical Track",
    period: "October 2025",
    metrics: "C++ · UML · Memory Optimization",
    highlights: [
      "Authored a structured feature proposal and technical UML class diagram modeling game entity relationships, composition, and inheritance.",
      "Implemented C++ feature extensions following object-oriented engineering guidelines established by the EA Sports College Football team.",
      "Audited the codebase for memory inefficiencies and refactored underlying data structures to reduce unnecessary allocations.",
    ],
    skills: ["C++", "UML", "OOP", "Data Structures", "Memory Optimization", "Git"],
  },
];

export const VERIFIED_COURSEWORK: CourseItem[] = [
  { code: "CSCI 3310U", name: "Systems Programming", grade: "A+", term: "Fall 2025", highlight: true },
  { code: "CSCI 2010U", name: "Data Structures", grade: "A+", term: "Fall 2024", highlight: true },
  { code: "CSCI 2050U", name: "Computer Architecture I", grade: "A+", term: "Winter 2024", highlight: true },
  { code: "CSCI 2040U", name: "Software Design & Analysis", grade: "A+", term: "Winter 2025", highlight: true },
  { code: "CSCI 2020U", name: "Software Systems Dev. & Integration", grade: "A+", term: "Winter 2025", highlight: true },
  { code: "CSCI 2000U", name: "Scientific Data Analysis", grade: "A+", term: "Fall 2024", highlight: true },
  { code: "CSCI 3090U", name: "Computer Graphics & Visualization", grade: "A", term: "Fall 2025" },
  { code: "CSCI 3070U", name: "Analysis & Design of Algorithms", grade: "A-", term: "Fall 2025" },
  { code: "CSCI 3060U", name: "Software Quality Assurance", grade: "In Progress", term: "Winter 2026" },
  { code: "CSCI 3230U", name: "Web Development", grade: "In Progress", term: "Winter 2026" },
  { code: "CSCI 3030U", name: "Database Systems & Concepts", grade: "B", term: "Fall 2025" },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "IBM Generative AI Engineering Professional Certificate",
    issuer: "IBM / Coursera",
    year: "2026",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Languages",
    description: "Systems, backend, querying, and strict frontend development.",
    skills: ["Python", "C++", "Java", "TypeScript", "SQL", "JavaScript", "HTML/CSS"],
  },
  {
    name: "AI & Data Engineering",
    description: "Multi-agent orchestration, RAG architectures, vector indexing, and scientific Python.",
    skills: [
      "LangChain",
      "IBM watsonx.ai",
      "ChromaDB",
      "OpenAI API",
      "Gemini API",
      "RAG",
      "Multi-Agent Systems",
      "NumPy",
      "Pandas",
      "Scikit-learn",
    ],
  },
  {
    name: "Web & API Frameworks",
    description: "Production React/Next.js frontends, MDX documentation, and Python REST services.",
    skills: ["Next.js 16", "React 19", "MDX", "Flask", "Gradio", "Tailwind CSS v4", "REST APIs"],
  },
  {
    name: "Systems & Tooling",
    description: "Version control, Linux workflows, modeling, and Cloudflare edge deployment.",
    skills: [
      "Linux",
      "Git",
      "GitHub",
      "Cloudflare Pages",
      "Edge Functions",
      "UML",
      "Docker",
      "PostgreSQL",
    ],
  },
];
