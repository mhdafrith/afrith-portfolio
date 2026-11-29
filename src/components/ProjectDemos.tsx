import React from "react";
import { motion } from "framer-motion";
import { Clapperboard } from "lucide-react";

interface ProjectDemo {
  title: string;
  videoUrl: string;
}

const projectDemos: ProjectDemo[] = [
  {
    title: "My Pocket Friendly Personal Info AI",
    videoUrl: "https://www.loom.com/embed/736aa650e20e458fb298ff28b9faf6e7",
  },
  {
    title: "Universal Document Classifier & Extractor SOP",
    videoUrl: "https://www.loom.com/embed/67edd2870660465895dce4fde7726eb3",
  },
  {
    title: "Universal Document Classifier & Extractor SOP Part-2",
    videoUrl: "https://www.loom.com/embed/5e8a541d0954405f9589c2ae2aedfb3b",
  },
];

const ProjectDemoSection: React.FC = () => {
  return (
    <section id="demos" className="py-24 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-white/45 mb-3 inline-flex items-center gap-2">
          <Clapperboard className="w-3.5 h-3.5" /> Demos
        </p>
        <motion.h2
          className="section-heading-premium"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Project <span className="font-light">demo videos</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projectDemos.map((demo, i) => (
            <motion.div
              key={demo.videoUrl}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glow-card flex flex-col"
            >
              <div className="aspect-video w-full bg-white/[0.03]">
                <iframe
                  src={demo.videoUrl}
                  title={demo.title}
                  loading="lazy"
                  allowFullScreen
                  className="w-full h-full border-0"
                ></iframe>
              </div>
              <div className="p-4 border-t border-white/10">
                <h3 className="text-sm font-semibold text-white leading-snug">{demo.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectDemoSection;
