import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Folder, Github, Star } from 'lucide-react';
import siteConfig from '@/lib/siteConfig';

interface Project {
  title: string;
  description: string;
  stack: string;
  url: string;
  featured?: boolean;
}

// Featured (newest first), then older projects
const projects: Project[] = [
  {
    title: "Agentic RAG — arXiv Paper Curator",
    description: "LangGraph agent with guardrails, document grading and query rewriting over hybrid BM25 + vector search on OpenSearch. Daily Airflow ingestion, Langfuse tracing, deployed on AWS EKS via CI/CD.",
    stack: "LangGraph · OpenSearch · EKS",
    url: "https://github.com/mhdafrith/Agentic-RAG-CICD",
    featured: true,
  },
  {
    title: "MultiModal RAG Pipeline",
    description: "PDF → layout-aware Markdown (PP-DocLayout-V3 + GLM-OCR) → Qdrant hybrid search → re-ranked answers. GPT-4o captions figures; runs in the cloud or fully local via Ollama.",
    stack: "Qdrant · GLM-OCR · FastAPI",
    url: "https://github.com/mhdafrith/multi-modal-rag",
    featured: true,
  },
  {
    title: "Corrective + Self-Reflective RAG",
    description: "Grades retrieved context, falls back to Tavily web search when it's weak, and iteratively checks answers for grounding and hallucinations. Hybrid search with optional HyDE and re-ranking.",
    stack: "CRAG · Qdrant · Tavily",
    url: "https://github.com/mhdafrith/c-rag_s-rag_cicd",
    featured: true,
  },
  {
    title: "Multi-Source RAG + Text-to-SQL",
    description: "Routes questions to document RAG, Text-to-SQL (Vanna) or both. Redis + S3 caching cuts LLM cost 40–60%; serverless on AWS Lambda with OPIK observability.",
    stack: "Vanna.ai · Pinecone · Lambda",
    url: "https://github.com/mhdafrith/text2sql_rag",
    featured: true,
  },
  {
    title: "FastAPI RAG with CI/CD",
    description: "Document Q&A API on LangChain + Qdrant with RAGAS evaluation and LangSmith tracing. Pytest coverage gates, Docker image to ECR, deployed with GitHub Actions.",
    stack: "FastAPI · RAGAS · Docker",
    url: "https://github.com/mhdafrith/fastapi_rag_ci-cd-",
    featured: true,
  },
  {
    title: "Universal Document Classifier & Extractor",
    description: "Streamlit app that identifies any uploaded document (invoice, resume, Aadhaar, PAN…) and extracts schema-based fields via Llama Cloud Classify & Extract APIs.",
    stack: "Llama Cloud · Streamlit",
    url: "https://dp23zgah4gwrkjvgpho9pm.streamlit.app",
  },
  {
    title: "Agentic RAG Chatbot — Research + Live News",
    description: "FAISS semantic search over 100+ arXiv papers combined with CrewAI agents and Groq Llama 3 for real-time news answers.",
    stack: "CrewAI · FAISS",
    url: "https://github.com/mhdafrith/-Agentic-RAG-Chatbot-for-Research-Papers-Live-News",
  },
  {
    title: "My Pocket Personal Info AI",
    description: "Privacy-aware RAG chatbot that answers personal queries from your own uploaded ID cards and mark sheets.",
    stack: "LangChain · Groq",
    url: "https://github.com/mhdafrith/personal-info-chatbot",
  },
  {
    title: "Depression Prediction (Deep Learning)",
    description: "PyTorch neural network on mental-health survey data reaching 91% accuracy, served as a Streamlit app.",
    stack: "PyTorch",
    url: "https://drpvau5tc5o6dhruzza62m.streamlit.app/",
  },
  {
    title: "Term Deposit Subscription Predictor",
    description: "LogReg / Random Forest / XGBoost on 45K+ bank-marketing records (AUC 0.93), deployed on AWS EC2.",
    stack: "Scikit-learn · XGBoost",
    url: "https://github.com/mhdafrith/Final_project",
  },
  {
    title: "Chicago Crime Analyzer",
    description: "ETL over 2M+ crime records with Power BI heatmaps, trends and arrest analytics.",
    stack: "Python · Power BI",
    url: "https://github.com/mhdafrith/chicago_crime_analyser",
  },
  {
    title: "DataSpark — Global Electronics",
    description: "Multi-source data pipeline and Power BI dashboards on store performance and customer segments.",
    stack: "SQL · Power BI",
    url: "https://github.com/mhdafrith/DataSpark-Illuminating-Insights-for-Global-Electronics",
  },
  {
    title: "Redbus Scraping + Filtering",
    description: "Scraped 5,000+ bus listings with Selenium into an interactive Streamlit filter dashboard.",
    stack: "Selenium · Streamlit",
    url: "https://github.com/mhdafrith/Redbus-Data-Scraping-with-Selenium-Dynamic-Filtering-using-Streamlit",
  },
  {
    title: "Customer Conversion Analysis",
    description: "Clickstream analysis to understand and predict online shopping behaviour.",
    stack: "Pandas · EDA",
    url: "https://github.com/mhdafrith/Customer-Conversion-Analysis-for-Online-Shopping-Using-Clickstream-Data",
  },
];

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-white/45 mb-3">Work</p>
        <motion.h2
          className="section-heading-premium"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-light">My</span> projects
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <motion.a
              key={p.url}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
              className="group glow-card p-5 flex flex-col min-h-[220px]"
            >
              <div className="flex items-center justify-between mb-4">
                <Folder className="w-5 h-5 text-white/50" />
                {p.featured && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-200/80">
                    <Star className="w-3 h-3 fill-amber-300/80 text-amber-300/80" /> Featured
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-white leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">{p.description}</p>
              <div className="mt-auto pt-4 flex items-center justify-between gap-3 text-xs">
                <span className="font-mono text-white/45 truncate">{p.stack}</span>
                <span className="inline-flex items-center gap-1 text-white/55 group-hover:text-white transition-colors shrink-0">
                  View <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={`${siteConfig.socials.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/75 hover:text-white hover:border-white/40 transition-colors"
          >
            <Github className="w-4 h-4" /> View all repositories
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
