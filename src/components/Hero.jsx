import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Github, Linkedin, Mail, ArrowUpRight, Sparkles, MapPin } from 'lucide-react';

export default function Hero({ onOpenContact, onOpenResume }) {
  return (
    <section id="hero" className="min-h-screen flex flex-col lg:flex-row relative bg-black overflow-hidden">
      
      {/* Background ambient lighting for left content */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[300px] bg-gradient-to-tr from-zinc-800/10 to-transparent rounded-full blur-[100px] pointer-events-none" />

      {/* Left Side: Content area (Full height on desktop, centered vertically) */}
      <div className="w-full lg:w-1/2 min-h-screen flex flex-col justify-center items-center lg:items-start text-center lg:text-left px-6 sm:px-16 lg:pl-24 lg:pr-12 pt-28 pb-16 z-10 relative">
        <div className="flex flex-col gap-6 max-w-xl w-full">
          
          {/* Mobile Profile Image (Visible on mobile only, placed above text) */}
          <div className="lg:hidden w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-white/10 p-1 bg-zinc-950 shadow-xl mb-2 self-center shrink-0">
            <img 
              src={portfolioData.personalInfo.profileImage} 
              alt={portfolioData.personalInfo.name} 
              className="w-full h-full object-cover rounded-full grayscale"
              onError={(e) => {
                e.target.src = portfolioData.personalInfo.formalImage;
              }}
            />
          </div>

          {/* Status Pill */}
          <div className="self-center lg:self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 text-xs font-mono text-zinc-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            <span>{portfolioData.personalInfo.location}</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.1]">
            Hi, I'm <span className="font-serif italic font-normal text-gradient">{portfolioData.personalInfo.name}</span>
          </h1>

          {/* Subtitle / Role */}
          <h2 className="text-lg sm:text-xl font-normal text-zinc-400">
            {portfolioData.personalInfo.title}
          </h2>

          {/* Tagline / Pitch */}
          <p className="text-sm sm:text-base text-zinc-400/90 leading-relaxed font-light">
            {portfolioData.personalInfo.tagline}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-2">
            <button
              onClick={onOpenContact}
              className="relative inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4" />
              Get in Touch
            </button>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-zinc-200 bg-zinc-900/80 hover:bg-zinc-800 border border-white/15 transition-all hover:border-white/30 transform hover:-translate-y-0.5"
            >
              View Resume
              <ArrowUpRight className="w-4 h-4 text-zinc-400" />
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 pt-6 border-t border-white/5 w-full justify-center lg:justify-start">
            <a
              href={portfolioData.personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={portfolioData.personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${portfolioData.personalInfo.email}`}
              className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email
            </a>
          </div>

        </div>
      </div>

      {/* Right Side: Full Screen Portrait Image (Desktop Only, covers complete right half) */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 h-full hidden lg:block overflow-hidden group">
        <img 
          src={portfolioData.personalInfo.profileImage} 
          alt={portfolioData.personalInfo.name} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-[1000ms] ease-out"
          onError={(e) => {
            e.target.src = portfolioData.personalInfo.formalImage;
          }}
        />
        {/* Soft edge fade overlay back into background */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent pointer-events-none" />
      </div>

    </section>
  );
}
