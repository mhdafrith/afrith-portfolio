import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import siteConfig from "@/lib/siteConfig";

const stats = [
  { value: "1+", label: "Years in GenAI" },
  { value: "5+", label: "RAG systems shipped" },
  { value: "60K+", label: "Docs / month automated" },
  { value: "80%", label: "Tester effort reduced" },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" },
});

const HeroSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const socials = [
    { href: siteConfig.socials.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: siteConfig.socials.github, label: "GitHub", icon: Github },
    { href: `mailto:${siteConfig.email}`, label: "Email", icon: Mail },
    { href: siteConfig.resume, label: "Resume", icon: Download },
  ];

  return (
    <section id="about" className="min-h-screen flex items-center px-4 md:px-6 py-20 relative overflow-hidden">
      <div className="corner-light-premium"></div>
      <div className="absolute w-[700px] h-[700px] rounded-full bg-radial-glow-premium opacity-40 top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 z-0 animate-glow-pulse"></div>

      <div className="max-w-6xl w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-12 lg:gap-16 items-center">
        {/* Left: text */}
        <div className="order-2 lg:order-1">
          <motion.p
            {...fadeUp(0)}
            className="font-mono text-xs tracking-[0.25em] uppercase text-white/50 mb-6"
          >
            GenAI Engineer · RAG &amp; Agentic AI · LLMOps
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            className="hero-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-white"
          >
            Building <span className="italic font-light text-white/80">agentic</span> RAG systems
            that ship to <span className="italic font-light text-white/80">production</span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-6 text-lg text-white/65 max-w-xl leading-relaxed">
            Hi, I'm {siteConfig.name} — a Generative AI Engineer at SRM Tech building self-hosted LLM
            automation, multimodal &amp; hybrid RAG, and Text-to-SQL systems with FastAPI, vector search,
            cloud deployment and evaluation baked in.
          </motion.p>

          {/* Email chip + CTAs */}
          <motion.div {...fadeUp(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 bg-white text-black font-medium text-sm px-5 py-3 rounded-md hover:bg-white/90 transition-colors">
              Get in touch
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#projects" className="cta-button-premium text-sm px-5 py-3">
              See my work
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/55">
            <button
              onClick={copyEmail}
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] pl-3 pr-2 py-1.5 hover:border-white/30 transition-colors"
              aria-label="Copy email address"
            >
              <Mail className="w-3.5 h-3.5" />
              <span className="text-white/80">{siteConfig.email}</span>
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              </span>
            </button>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> {siteConfig.location}
            </span>
          </motion.div>

          {/* Stats */}
          <motion.div
            {...fadeUp(0.5)}
            className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-light text-white">{s.value}</div>
                <div className="mt-1 font-mono text-[10px] tracking-[0.18em] uppercase text-white/45">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: featured photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="order-1 lg:order-2 flex flex-col items-center"
        >
          <div className="relative w-full max-w-[220px] sm:max-w-[280px] lg:max-w-[340px]">
            <div className="absolute -inset-3 rounded-[28px] border border-white/10" aria-hidden />
            <div className="absolute -inset-10 rounded-full bg-white/10 blur-3xl opacity-40" aria-hidden />
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
              <img
                src="/profile.jpg"
                alt={siteConfig.name}
                className="w-full h-full object-cover"
                style={{ objectPosition: "50% 20%" }}
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs text-white/90 bg-black/50 backdrop-blur-md border border-white/15 rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 lg:mt-8 flex items-center gap-3">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/50 hover:scale-110 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
