import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin, Mail, Heart, Check, Copy, ExternalLink } from 'lucide-react';

export default function Footer({ onOpenContact, onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-zinc-950/80 backdrop-blur-md py-16 px-4 mt-28 overflow-hidden">
      
      {/* Background ambient radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-gradient-to-t from-zinc-800/20 via-zinc-900/5 to-transparent rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto flex flex-col gap-12 relative z-10">
        
        {/* Top Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* Brand Column (6 cols on md) */}
          <div className="md:col-span-6 flex flex-col gap-4 items-center md:items-start text-center md:text-left">
            <a 
              href="#hero" 
              className="flex items-center gap-2.5 text-white font-semibold group text-decoration-none"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-zinc-700 to-white flex items-center justify-center text-black font-bold text-sm shadow-lg group-hover:scale-105 transition-transform duration-300">
                SP
              </div>
              <span className="text-base font-semibold tracking-tight text-white group-hover:text-zinc-300 transition-colors">
                {portfolioData.personalInfo.name}
              </span>
            </a>
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed max-w-sm">
              {portfolioData.personalInfo.tagline}
            </p>
            
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/10 text-[10px] font-mono text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for full-time roles & projects</span>
            </div>
          </div>

          {/* Navigation Links Column (3 cols on md) */}
          <div className="md:col-span-3 flex flex-col gap-4 items-center md:items-start">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              // Sitemap
            </h4>
            <div className="flex flex-col gap-2.5 items-center md:items-start text-xs font-medium text-zinc-400">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#experience" className="hover:text-white transition-colors">Experience</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <button onClick={onOpenResume} className="hover:text-white transition-colors text-left">
                View Resume
              </button>
            </div>
          </div>

          {/* Quick Connect CTA Column (3 cols on md) */}
          <div className="md:col-span-3 flex flex-col gap-4 items-center md:items-start">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              // Connect
            </h4>
            <div className="flex flex-col gap-3 w-full max-w-xs items-center md:items-start">
              
              {/* Copy Email Button Card */}
              <div className="w-full flex items-center justify-between gap-2 p-2 rounded-xl bg-zinc-900 border border-white/5 hover:border-white/15 transition-all">
                <span className="text-[10px] text-zinc-400 font-mono truncate px-1">
                  shanualr20@gmail.com
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all shrink-0"
                  title="Copy email"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <button
                onClick={onOpenContact}
                className="w-full text-center py-2.5 rounded-xl text-xs font-semibold text-black bg-white hover:bg-zinc-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              >
                Send a Message
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Tech Info Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5 text-xs text-zinc-500 font-mono w-full">
          <div className="flex flex-col items-center sm:items-start gap-1 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Shanu SP. All Rights Reserved.</p>
            <p className="text-[10px] text-zinc-600 flex items-center gap-1.5 justify-center sm:justify-start">
              Engineered with React, Tailwind & Vite 
              <Heart className="w-3 h-3 text-zinc-600 fill-zinc-600/30" />
            </p>
          </div>

          {/* Social Icons & Scroll Top */}
          <div className="flex items-center gap-3">
            <a 
              href={portfolioData.personalInfo.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-zinc-900 border border-white/5 hover:border-white/15 text-zinc-400 hover:text-white hover:scale-105 transition-all"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href={portfolioData.personalInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-zinc-900 border border-white/5 hover:border-white/15 text-zinc-400 hover:text-white hover:scale-105 transition-all"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white hover:scale-105 hover:bg-zinc-800 transition-all ml-2"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4 animate-bounce" style={{ animationDuration: '3s' }} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
