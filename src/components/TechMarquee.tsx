import React from "react";

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const SI = (slug: string, color = "ffffff") => `https://cdn.simpleicons.org/${slug}/${color}`;

type Tech = { name: string; logo: string };

const techStackRow1: Tech[] = [
  { name: "Python", logo: `${DI}/python/python-original.svg` },
  { name: "FastAPI", logo: `${DI}/fastapi/fastapi-original.svg` },
  { name: "Generative AI", logo: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" },
  { name: "Agentic AI", logo: SI("robotframework") },
  { name: "Vision Language Model", logo: `${DI}/pytorch/pytorch-original.svg` },
  { name: "Prompt Engineering", logo: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" },
  { name: "LangChain", logo: SI("langchain") },
  { name: "LangGraph", logo: SI("langgraph") },
  { name: "LlamaIndex", logo: "https://github.com/run-llama.png?size=64" },
  { name: "Groq", logo: "https://groq.com/favicon.ico" },
  { name: "Hugging Face", logo: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg" },
  { name: "Selenium", logo: `${DI}/selenium/selenium-original.svg` },
  { name: "PyTorch", logo: `${DI}/pytorch/pytorch-original.svg` },
  { name: "TensorFlow", logo: `${DI}/tensorflow/tensorflow-original.svg` },
];

const techStackRow2: Tech[] = [
  { name: "Streamlit", logo: "https://streamlit.io/images/brand/streamlit-mark-color.svg" },
  { name: "MLflow", logo: SI("mlflow", "0194E2") },
  { name: "SQL", logo: `${DI}/mysql/mysql-original.svg` },
  { name: "NLP", logo: SI("spacy", "09A3D5") },
  { name: "Looker Studio", logo: SI("looker", "4285F4") },
  { name: "AWS", logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" },
  { name: "Agentic RAG", logo: `${DI}/redis/redis-original.svg` },
  { name: "LLMs", logo: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg" },
  { name: "n8n Automation", logo: "https://n8n.io/favicon-32x32.png" },
  { name: "OCR", logo: SI("googlelens", "4285F4") },
  { name: "Docker", logo: `${DI}/docker/docker-original.svg` },
  { name: "Kubernetes", logo: `${DI}/kubernetes/kubernetes-original.svg` },
  { name: "GitHub Actions", logo: `${DI}/githubactions/githubactions-original.svg` },
  { name: "PostgreSQL", logo: `${DI}/postgresql/postgresql-original.svg` },
];

const techStackRow3: Tech[] = [
  { name: "Qdrant", logo: SI("qdrant", "DC244C") },
  { name: "Pinecone", logo: "https://www.pinecone.io/favicon.ico" },
  { name: "OpenSearch", logo: SI("opensearch", "005EB8") },
  { name: "FAISS", logo: SI("meta", "0467DF") },
  { name: "Chroma", logo: "https://www.trychroma.com/favicon.ico" },
  { name: "vLLM", logo: "https://docs.vllm.ai/en/latest/assets/logos/vllm-logo-only-light.ico" },
  { name: "Ollama", logo: SI("ollama") },
  { name: "Claude", logo: SI("claude", "D97757") },
  { name: "Gemini", logo: SI("googlegemini", "8E75B2") },
  { name: "Docling", logo: "https://github.com/docling-project.png?size=64" },
  { name: "RAGAS", logo: SI("pytest", "0A9EDC") },
  { name: "Langfuse", logo: "https://langfuse.com/favicon.ico" },
  { name: "Apache Airflow", logo: `${DI}/apacheairflow/apacheairflow-original.svg` },
  { name: "Redis", logo: `${DI}/redis/redis-original.svg` },
  { name: "Grafana", logo: `${DI}/grafana/grafana-original.svg` },
  { name: "Pytest", logo: `${DI}/pytest/pytest-original.svg` },
];

const renderMarqueeItems = (items: Tech[], keyPrefix: string) =>
  items.map((tech, index) => (
    <span
      key={`${keyPrefix}-${index}`}
      className="tech-badge-premium mx-4 flex items-center text-white text-sm min-w-fit"
    >
      <img
        src={tech.logo}
        alt=""
        loading="lazy"
        className="w-5 h-5 mr-2 object-contain rounded-sm"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      {tech.name}
    </span>
  ));

const MarqueeRow: React.FC<{ items: Tech[]; direction: "left" | "right" }> = ({ items, direction }) => (
  <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
    <div className={`${direction === "left" ? "animate-scroll-left" : "animate-scroll-right"} flex w-max whitespace-nowrap py-3`}>
      {renderMarqueeItems(items, "a")}
      {renderMarqueeItems(items, "b")}
    </div>
  </div>
);

const TechMarquee: React.FC = () => {
  return (
    <section className="py-16 relative max-w-screen-xl mx-auto px-4 md:px-10 overflow-hidden" aria-label="Tech stack">
      <div className="absolute w-[400px] h-[400px] rounded-full bg-radial-glow-premium opacity-30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"></div>
      <div className="relative z-10 space-y-6">
        <MarqueeRow items={techStackRow1} direction="right" />
        <MarqueeRow items={techStackRow2} direction="left" />
        <MarqueeRow items={techStackRow3} direction="right" />
      </div>
    </section>
  );
};

export default TechMarquee;
