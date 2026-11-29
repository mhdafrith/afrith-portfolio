import React from 'react';
import { motion } from 'framer-motion';
import { EducationTraveler } from './JourneyTravelers';

interface Education {
  years: string;
  degree: string;
  institution: string;
  mode?: string;
  current?: boolean;
}

// Oldest → newest, so the line reads left to right
const educationData: Education[] = [
  {
    years: "2017 – 2023",
    degree: "B.Sc Optometry",
    institution: "Vasan Institute of Ophthalmology and Research, Chennai",
  },
  {
    years: "2023 – 2025",
    degree: "Master of Business Administration (MBA)",
    institution: "SRM Institute of Science and Technology, Chennai",
  },
  {
    years: "Jan 2026 – Present",
    degree: "Master of Computer Applications (MCA)",
    institution: "SRM University, Sikkim",
    mode: "Distance Education · Pursuing",
    current: true,
  },
];

const Dot: React.FC<{ current?: boolean }> = ({ current }) => (
  <span
    className={`relative z-10 block w-3.5 h-3.5 rounded-full border-2 ${
      current ? "bg-emerald-400 border-emerald-300/50 shadow-[0_0_12px_rgba(52,211,153,0.7)]" : "bg-black border-white/50"
    }`}
  >
    {current && <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />}
  </span>
);

const EducationTimeline: React.FC = () => {
  return (
    <section id="education" className="py-24 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs tracking-[0.25em] uppercase text-white/45 mb-3">Education</p>
        <motion.h2
          className="section-heading-premium"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Learning <span className="font-light">never stops</span>
        </motion.h2>

        {/* Desktop: horizontal line */}
        <div className="hidden md:block relative pt-[115px]">
          {/* Walker: optometrist → MBA suit → MCA developer. Track spans dot 1 → dot 3. */}
          <EducationTraveler className="absolute left-0 top-0 h-[115px] w-[calc(66.667%+26.667px)]" />
          <motion.div
            className="absolute left-0 right-0 top-[115px] h-px bg-gradient-to-r from-white/10 via-white/30 to-emerald-400/50 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
          <div className="grid grid-cols-3 gap-10">
            {educationData.map((item, i) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.2 }}
              >
                <p className={`mt-5 font-mono text-xs tracking-wider ${item.current ? "text-emerald-300" : "text-white/50"}`}>
                  {item.years}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white leading-snug">{item.degree}</h3>
                <p className="mt-1 text-sm text-white/60">{item.institution}</p>
                {item.mode && <p className="mt-1 text-xs font-mono text-white/40">{item.mode}</p>}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical line */}
        <div className="md:hidden relative pl-8">
          <div className="absolute left-[6px] top-1 bottom-1 w-px bg-gradient-to-b from-white/10 via-white/30 to-emerald-400/50" />
          <div className="space-y-10">
            {educationData.map((item) => (
              <div key={item.degree} className="relative">
                <span className="absolute -left-8 top-0.5">
                  <Dot current={item.current} />
                </span>
                <p className={`font-mono text-xs tracking-wider ${item.current ? "text-emerald-300" : "text-white/50"}`}>
                  {item.years}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-white leading-snug">{item.degree}</h3>
                <p className="mt-1 text-sm text-white/60">{item.institution}</p>
                {item.mode && <p className="mt-1 text-xs font-mono text-white/40">{item.mode}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationTimeline;
