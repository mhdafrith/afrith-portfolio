import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, ChevronDown, MapPin } from "lucide-react";
import { ExperienceTraveler } from "./JourneyTravelers";

interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: { title: string; points: string[] }[];
  award?: { title: string; detail: string };
  skills: string[];
}

const experiences: Experience[] = [
  {
    role: "Generative AI Engineer",
    company: "SRM Tech Pvt Ltd",
    period: "Feb 2026 – Present",
    location: "Chennai",
    current: true,
    summary:
      "Building GenAI tooling for automotive C-code testing — 5+ tools that bring self-hosted LLMs into static-analysis and remediation workflows under MISRA, CERT and CWE guidelines.",
    highlights: [
      {
        title: "FixGenAI — AI-powered C code remediation platform",
        points: [
          "Built an automated workflow that ingests client C code, runs Polyspace and Helix QAC static analysis, and consolidates warnings for remediation.",
          "Integrated self-hosted LLMs (Qwen Coder served on vLLM) to analyse each warning and generate guideline-compliant code fixes aligned with MISRA, CERT and CWE.",
          "Cut software testers' manual effort by 80% by automating warning analysis and code correction across the static-analysis and testing workflow.",
        ],
      },
      {
        title: "FuncAtlas & static-analysis automation",
        points: [
          "Built FuncAtlas for function-level complexity estimation to help plan testing effort.",
          "Automated static-analysis tool execution and report generation end to end, replacing repetitive manual runs.",
        ],
      },
    ],
    award: {
      title: "Extra Miler Award — SRM Tech",
      detail: "Recognised for automating static-analysis execution and reporting in the C-code testing workflow.",
    },
    skills: [
      "Python", "C", "Self-Hosted LLMs", "vLLM", "Qwen Coder", "Prompt Engineering",
      "Polyspace", "Helix QAC", "MISRA", "CERT", "CWE", "Workflow Automation",
    ],
  },
  {
    role: "AI Engineer Trainee",
    company: "Recykal",
    period: "Mar 2025 – Sep 2025",
    location: "Hyderabad",
    summary:
      "Built document-intelligence and RAG systems for waste-management compliance — from raw uploads to validated, structured data at 60K+ documents a month.",
    highlights: [
      {
        title: "Document understanding & data extraction (DocAI)",
        points: [
          "Built an automated DocAI pipeline that unzips and organises uploads, classifies document types with Donut (Vision Transformer) and extracts structured key-value data.",
          "Designed a multi-layer extraction stack — Donut for vision-language understanding, LlamaParse + LLM for semantic parsing, and OCR + LLM fallback for low-quality scans — followed by a validation layer cross-checked against three independent datasets.",
          "Scaled to 60K+ documents/month at 92% accuracy, a 7x productivity boost, with log analytics and dashboards for error detection and SLA tracking.",
        ],
      },
      {
        title: "Hazardous-waste disposal RAG chatbot",
        points: [
          "Built a domain-specific RAG assistant (LangChain + ChromaDB, text-embedding-3-large) over 500+ recycler SOPs, reaching 92% answer relevance on RAGAS.",
          "Improved retrieval precision by ~45% over keyword search and cut manual compliance checks by ~60% through automated ingestion, cleaning and validation.",
        ],
      },
    ],
    skills: [
      "Donut (ViT)", "LlamaParse", "OCR + LLM", "LangChain", "ChromaDB", "OpenAI Embeddings",
      "RAGAS", "Document Classification", "Key-Value Extraction", "AWS S3", "Data Validation",
    ],
  },
];

const ExperienceCard: React.FC<{ exp: Experience; index: number }> = ({ exp, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      {/* Dates sit just below the road line */}
      <span
        className={`inline-block md:mt-5 mb-5 font-mono text-xs tracking-wider px-3 py-1 rounded-full border ${
          exp.current ? "border-emerald-400/40 text-emerald-300 bg-emerald-400/10" : "border-white/15 text-white/60"
        }`}
      >
        {exp.period}
      </span>

      <div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((o) => !o);
          }
        }}
        className="group glow-card p-6 md:p-8 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/30"
      >
        <div>
          <h3 className="text-2xl font-semibold text-white">{exp.role}</h3>
          <p className="mt-1 text-white/70 inline-flex flex-wrap items-center gap-2">
            <Briefcase className="w-4 h-4" /> {exp.company}
            <span className="text-white/30">·</span>
            <MapPin className="w-4 h-4" /> {exp.location}
          </p>
        </div>

        <p className="mt-5 text-white/75 leading-relaxed">{exp.summary}</p>

        <div
          className={`flex items-center gap-1.5 mt-5 font-mono text-[11px] tracking-[0.2em] uppercase text-white/40 transition-opacity duration-300 ${
            open ? "opacity-0 h-0 mt-0 overflow-hidden" : "md:group-hover:opacity-0 md:group-hover:h-0 md:group-hover:mt-0 md:group-hover:overflow-hidden"
          }`}
        >
          <ChevronDown className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Hover to see details</span>
          <span className="md:hidden">Tap to see details</span>
        </div>

        {/* Details: collapsed until hover (desktop) or tap (touch) */}
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100"
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-6 grid gap-4">
              {exp.highlights.map((h) => (
                <div key={h.title} className="rounded-lg border border-white/10 bg-white/[0.02] p-5">
                  <h4 className="font-medium text-white mb-3">{h.title}</h4>
                  <ul className="space-y-2 text-sm text-white/70 leading-relaxed">
                    {h.points.map((p, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-2 w-1 h-1 rounded-full bg-white/50 shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {exp.award && (
              <div className="mt-6 flex items-start gap-3 rounded-lg border border-amber-300/20 bg-amber-300/[0.04] p-4">
                <Award className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-100">{exp.award.title}</p>
                  <p className="text-sm text-white/60">{exp.award.detail}</p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2 mt-6">
              {exp.skills.map((skill) => (
                <span key={skill} className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-white/70">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const WorkExperience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-white/45 mb-3">Experience</p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-heading-premium"
        >
          Where I've <span className="font-light">worked</span>
        </motion.h2>

        <div className="relative md:pt-[160px]">
          {/* Road: horizontal line the truck/car drives along (desktop) */}
          <div className="hidden md:block absolute left-0 right-0 top-[160px] h-px bg-gradient-to-r from-white/15 via-white/30 to-emerald-400/50" />
          <ExperienceTraveler className="hidden md:block absolute left-0 right-0 top-0 h-[160px]" />
          <div className="grid gap-10 md:gap-6 md:grid-cols-2 items-start">
            {/* Oldest → newest so the journey reads left to right */}
            {[...experiences].reverse().map((exp, index) => (
              <ExperienceCard key={exp.company} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
