import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, Maximize2, Pause, Play, Trophy } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface Slide {
  src: string;
  title: string;
  caption: string;
  award: string;
  org: string;
  date: string;
  icon: React.ElementType;
  post: string;
}

const EXTRA_MILER = {
  award: "Extra Miler Award",
  org: "SRM Tech · Accolades R&R Program",
  date: "Sep 2026",
  icon: Award,
  post: "https://www.linkedin.com/posts/mohamed-afrit-s_srmtech-extramileraward-share-7529115053640347648-N66t/",
};

const DATATHON = {
  award: "Best Innovation Award — National Datathon",
  org: "SRM Institute of Science & Technology · Faculty of Management",
  date: "Feb 2025",
  icon: Trophy,
  post: "https://www.linkedin.com/posts/mohamed-afrit-s_datathon-machinelearning-datascience-activity-7300528604214349825-u4_6",
};

const slides: Slide[] = [
  {
    ...EXTRA_MILER,
    src: "/awards/extra-miler-certificate.jpg",
    title: "Receiving the Extra Miler Award",
    caption:
      "Recognised by SRM Tech for outstanding performance and consistency at work, for automating the execution of static-analysis tools and report generation. This significantly cut manual effort in the C-code testing workflow.",
  },
  {
    ...DATATHON,
    src: "/awards/datathon-demo.jpg",
    title: "Demonstrating the built app to the judges",
    caption:
      "Walking the judges through our sales-forecasting solution: an ML model that predicts daily sales quantities using Linear Regression and Random Forest Regressor, served through a Streamlit web app.",
  },
  {
    ...DATATHON,
    src: "/awards/datathon-stage.jpg",
    title: "Receiving the Best Innovation award on stage",
    caption:
      "Team Code Crew on stage at the national-level Datathon organised by the IntellectA Systems Club, Faculty of Management, SRM IST.",
  },
  {
    ...DATATHON,
    src: "/awards/datathon-award.jpg",
    title: "Best Innovation award with ₹1,000 cash prize",
    caption:
      "The award certificate presented to Team Code Crew for “The Best Innovation” at the Datathon competition, along with a ₹1,000 cash prize.",
  },
  {
    ...DATATHON,
    src: "/awards/datathon-certificate.jpg",
    title: "Certificate of appreciation",
    caption:
      "Personal certificate for the Best Innovative Idea in DATATHON, a machine learning hackathon held at SRM IST, Kattankulathur on 25 February 2025.",
  },
];

const INTERVAL = 4500;
const VISIBLE_BEHIND = 3;

const AwardsSection: React.FC = () => {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [lightbox, setLightbox] = useState<Slide | null>(null);
  const reduceMotion = useReducedMotion();
  const n = slides.length;

  const go = useCallback((dir: number) => setActive((a) => (a + dir + n) % n), [n]);

  const stackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stackRef, { amount: 0.5 });
  const running = playing && inView && !hovered && !lightbox && !reduceMotion;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(t);
  }, [running, active, go]);

  const current = slides[active];
  const Icon = current.icon;

  return (
    <section id="awards" className="py-24 px-4 md:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-white/45 mb-3">Achievements</p>
        <motion.h2
          className="section-heading-premium"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Awards &amp; <span className="font-light">recognition</span>
        </motion.h2>

        <div className="grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-14 items-center">
          {/* Stacked photo slideshow */}
          <div
            ref={stackRef}
            className="relative pt-16 pr-20 sm:pr-24"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div className="relative aspect-[16/10]">
              {slides.map((s, i) => {
                const offset = (i - active + n) % n;
                const visible = offset <= VISIBLE_BEHIND;
                const isFront = offset === 0;
                return (
                  <motion.button
                    key={s.src}
                    type="button"
                    tabIndex={isFront ? 0 : -1}
                    aria-hidden={!isFront}
                    aria-label={isFront ? `View larger: ${s.title}` : undefined}
                    onClick={() => (isFront ? setLightbox(s) : setActive(i))}
                    className="absolute inset-0 rounded-xl overflow-hidden border border-white/15 bg-neutral-900 shadow-[0_20px_50px_rgba(0,0,0,0.6)] group"
                    style={{ zIndex: n - offset, transformOrigin: "bottom left" }}
                    initial={false}
                    animate={{
                      x: offset * 26,
                      y: -offset * 20,
                      rotate: offset === 0 ? 0 : offset % 2 ? 3 * offset : -2 * offset,
                      scale: 1 - offset * 0.06,
                      opacity: visible ? 1 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 180, damping: 24 }}
                  >
                    <img
                      src={s.src}
                      alt={isFront ? s.title : ""}
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                    {/* dim the cards behind so the front one pops */}
                    <motion.div
                      className="absolute inset-0 bg-black pointer-events-none"
                      initial={false}
                      animate={{ opacity: isFront ? 0 : Math.min(0.12 + offset * 0.1, 0.45) }}
                      transition={{ duration: 0.4 }}
                    />
                    {isFront && (
                      <span className="absolute top-3 right-3 w-8 h-8 inline-flex items-center justify-center rounded-full bg-black/60 backdrop-blur-md border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photo"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex-1 flex items-center gap-1.5">
                {slides.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show photo ${i + 1}: ${s.title}`}
                    className="relative h-1 flex-1 rounded-full bg-white/15 overflow-hidden"
                  >
                    {i < active && <span className="absolute inset-0 bg-white/60" />}
                    {i === active && (
                      <motion.span
                        key={`${active}-${running}`}
                        className="absolute inset-y-0 left-0 bg-white"
                        initial={{ width: running ? "0%" : "100%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: running ? INTERVAL / 1000 : 0, ease: "linear" }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photo"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Description of the current photo */}
          <div className="relative min-h-[300px]" aria-live="polite">
            <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs text-amber-100">
                  <Icon className="w-3.5 h-3.5 text-amber-300" />
                  {current.award}
                </div>
                <p className="mt-3 text-sm text-white/50">
                  {current.org} <span className="text-white/30">·</span> {current.date}
                </p>

                <span className="mt-8 block font-mono text-xs tracking-[0.2em] text-white/40">
                  {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-2xl md:text-3xl font-semibold text-white leading-snug">{current.title}</h3>
                <div className="mt-4 w-10 h-px bg-amber-300/60" />
                <p className="mt-4 text-white/70 leading-relaxed">{current.caption}</p>

                <a
                  href={current.post}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1 text-sm text-white/65 hover:text-white transition-colors"
                >
                  View post on LinkedIn <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
          </div>
        </div>
      </div>

      <Dialog open={!!lightbox} onOpenChange={(v) => !v && setLightbox(null)}>
        <DialogContent className="max-w-4xl p-2 bg-black border-white/15">
          <DialogTitle className="sr-only">{lightbox?.title ?? "Award photo"}</DialogTitle>
          {lightbox && <img src={lightbox.src} alt={lightbox.title} className="w-full h-auto max-h-[85vh] object-contain rounded-md" />}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default AwardsSection;
