import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Github, Linkedin, Mail, ArrowUpRight, Sparkles, MapPin, Code2 } from 'lucide-react';

export default function Hero({ onOpenContact, onOpenResume }) {
  return (
    <section id="hero" className="min-h-screen pt-28 pb-16 flex flex-col justify-center items-center relative overflow-hidden px-4">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-zinc-800/20 via-white/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Container for Split Layout on Desktop */}
      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Side: Copy and Actions */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
          
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 text-xs font-mono text-zinc-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            <span>{portfolioData.personalInfo.location}</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.1]">
            Hi, I'm <span className="font-serif italic font-normal text-gradient">{portfolioData.personalInfo.name}</span>
          </h1>

          {/* Subtitle / Role */}
          <h2 className="text-lg sm:text-xl lg:text-2xl font-normal text-zinc-400 max-w-xl">
            {portfolioData.personalInfo.title}
          </h2>

          {/* Tagline / Pitch */}
          <p className="text-sm sm:text-base text-zinc-400/90 max-w-xl leading-relaxed font-light">
            {portfolioData.personalInfo.tagline}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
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

        {/* Right Side: Tall Portrait Image Frame */}
        <div className="lg:col-span-5 flex justify-center items-center relative group w-full mt-6 lg:mt-0">
          
          {/* Subtle Ambient Radial Glow on Hover */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-zinc-700/20 via-white/5 to-transparent rounded-[32px] blur-2xl opacity-40 group-hover:opacity-90 transition-opacity duration-700 pointer-events-none" />

          {/* Tall Glassmorphic Card Frame */}
          <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-[4/5] rounded-[32px] overflow-hidden border border-white/10 p-2.5 bg-zinc-950/60 backdrop-blur-xl shadow-2xl transition-all duration-500 group-hover:border-white/20 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            
            {/* The Image */}
            <img 
              src={portfolioData.personalInfo.profileImage} 
              alt={portfolioData.personalInfo.name} 
              className="w-full h-full object-cover rounded-[22px] grayscale hover:grayscale-0 transition-all duration-700 transform group-hover:scale-[1.03]"
              onError={(e) => {
                e.target.src = portfolioData.personalInfo.formalImage;
              }}
            />

            {/* Status Floating Code Badge */}
            <div className="absolute bottom-6 right-6 bg-zinc-950/90 border border-white/15 p-3 rounded-full text-emerald-400 shadow-xl z-20 group-hover:scale-105 transition-transform duration-300">
              <Code2 className="w-4 h-4" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
