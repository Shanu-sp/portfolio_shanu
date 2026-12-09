import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Github, Linkedin, Mail, ArrowUpRight, Sparkles, MapPin, Code2 } from 'lucide-react';
import HeroAtmosphere from './HeroAtmosphere';

export default function Hero({ onOpenContact, onOpenResume }) {
  const [isClicked, setIsClicked] = useState(false);

  return (
    <section id="hero" className="min-h-screen pt-28 pb-16 flex flex-col justify-center items-center relative overflow-hidden px-4">
      <HeroAtmosphere />

      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-zinc-800/30 via-white/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl w-full flex flex-col items-center text-center z-10">
        
        {/* Profile Avatar Frame with Laser Conic Glow */}
        <div className="relative mb-8 group">
          <div className={`absolute -inset-1 rounded-full bg-gradient-to-r from-zinc-500 via-white to-zinc-600 blur-md transition duration-700 group-hover:duration-200 animate-pulse ${
            isClicked ? 'opacity-100 scale-[1.03]' : 'opacity-50 group-hover:opacity-100'
          }`} />
          <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-white/20 p-1 bg-zinc-950">
            <img 
              src={portfolioData.personalInfo.profileImage} 
              alt={portfolioData.personalInfo.name} 
              onClick={() => setIsClicked(!isClicked)}
              className={`w-full h-full object-cover rounded-full cursor-pointer transition-all duration-500 transform ${
                isClicked ? 'grayscale-0 scale-105 border-white/40' : 'grayscale hover:grayscale-0 group-hover:scale-105'
              }`}
              onError={(e) => {
                e.target.src = portfolioData.personalInfo.formalImage;
              }}
            />
          </div>
          <div className="absolute bottom-1 right-1 bg-zinc-900 border border-white/20 p-1.5 rounded-full text-emerald-400 shadow-lg">
            <Code2 className="w-4 h-4" />
          </div>
        </div>

        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl sm:rounded-full bg-zinc-900/80 border border-white/10 text-xs font-mono text-zinc-300 mb-6 max-w-full">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0"></span>
          <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
          <span>{portfolioData.personalInfo.location}</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-white mb-4 leading-[1.1]">
          Hi, I'm <span className="font-serif italic font-normal text-gradient">{portfolioData.personalInfo.name}</span>
        </h1>

        {/* Subtitle / Role */}
        <h2 className="text-lg sm:text-xl md:text-2xl font-normal text-zinc-400 max-w-2xl mb-6">
          {portfolioData.personalInfo.title}
        </h2>

        {/* Tagline / Pitch */}
        <p className="text-sm sm:text-base text-zinc-400/90 max-w-xl mb-10 leading-relaxed font-light">
          {portfolioData.personalInfo.tagline}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {/* Laser Conic Highlight Button */}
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
        <div className="flex items-center gap-6 pt-4 border-t border-white/5">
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
    </section>
  );
}
