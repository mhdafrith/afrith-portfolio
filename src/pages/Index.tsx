import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import WorkExperience from '@/components/WorkExperience';
import AwardsSection from '@/components/AwardsSection';
import TechMarquee from '@/components/TechMarquee';
import ProjectsSection from '@/components/ProjectsSection';
import EducationTimeline from '@/components/EducationTimeline';
import ContactSection from '@/components/ContactSection';
import ProjectDemos from '@/components/ProjectDemos';

const Index: React.FC = () => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="bg-dark min-h-screen relative"
      >
        {/* Background premium effects */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
          {/* Main light source */}
          <div className="absolute -top-[30vh] -left-[30vh] w-[80vh] h-[80vh] rounded-full bg-radial-glow-premium opacity-60 animate-glow-pulse"></div>
          
          {/* Secondary light source */}
          <div
            className="absolute top-[70vh] -right-[20vh] w-[50vh] h-[50vh] rounded-full bg-radial-glow-premium opacity-40 animate-glow-pulse"
            style={{ animationDelay: '2s' }}
          ></div>
          
          {/* Premium light rays */}
          <div className="light-ray-premium" style={{ top: '15vh', left: 0, width: '40vw', transform: 'rotate(30deg)', opacity: 0.2 }}></div>
          <div className="light-ray-premium" style={{ top: '35vh', left: 0, width: '60vw', transform: 'rotate(15deg)', opacity: 0.15, animationDelay: '1s' }}></div>
          <div className="light-ray-premium" style={{ top: '65vh', left: 0, width: '50vw', transform: 'rotate(-10deg)', opacity: 0.12, animationDelay: '2s' }}></div>
          
          {/* Floating glow orbs */}
          <div className="absolute w-[100px] h-[100px] rounded-full bg-white/5 blur-xl animate-float" style={{ top: '20vh', left: '30vw', animationDelay: '0s' }}></div>
          <div className="absolute w-[80px] h-[80px] rounded-full bg-white/5 blur-xl animate-float" style={{ top: '60vh', right: '25vw', animationDelay: '1.5s' }}></div>
        </div>
        
        {/* Header */}
        <header className="fixed w-full top-0 z-50 bg-dark/80 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <a href="#about" className="text-xl font-bold italic">Mohamed Afrith</a>
            <nav className="flex items-center gap-6">
              <ul className="hidden md:flex items-center gap-6 font-mono text-xs tracking-widest uppercase text-white/60">
                {[
                  ["Awards", "#awards"],
                  ["Experience", "#experience"],
                  ["Projects", "#projects"],
                  ["Education", "#education"],
                  ["Contact", "#contact"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="hover:text-white transition-colors">{label}</a>
                  </li>
                ))}
              </ul>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="cta-button-premium text-sm px-4 py-1">
                Resume
              </a>
            </nav>
          </div>
        </header>
        
        {/* Main Sections */}
        <main className="pt-16 relative z-10">
          <HeroSection />
          <TechMarquee />
          <AwardsSection />
          <WorkExperience />
          <ProjectsSection />
          <ProjectDemos />
          <EducationTimeline />
          <ContactSection />
        </main>
        
        {/* Footer */}
        <footer className="py-12 px-4 border-t border-white/10 relative z-10">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-white/60">
              © {new Date().getFullYear()} Mohamed Afrith. All rights reserved.
            </p>
          </div>
        </footer>
      </motion.div>
    </AnimatePresence>
  );
};

export default Index;
