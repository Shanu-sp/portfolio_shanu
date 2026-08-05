import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer({ onOpenContact, onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-black/60 backdrop-blur-md py-12 px-4 mt-20">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <h3 className="text-lg font-light text-white">
              {portfolioData.personalInfo.name}
            </h3>
            <p className="text-xs text-zinc-400 font-mono">
              {portfolioData.personalInfo.title}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenResume}
              className="text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              Resume
            </button>
            <button
              onClick={onOpenContact}
              className="text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              Contact
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5 text-xs text-zinc-500 font-mono">
          <p>© {new Date().getFullYear()} Shanu P. Engineered with React & Agentic AI Aesthetics.</p>
          <div className="flex items-center gap-4">
            <a href={portfolioData.personalInfo.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              GitHub
            </a>
            <a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              LinkedIn
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
