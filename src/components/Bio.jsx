import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Cpu, Terminal, Layers, Zap } from 'lucide-react';

export default function Bio() {
  const pillars = [
    {
      icon: Terminal,
      title: "Full Stack Architecture",
      desc: "Specialized in Python (FastAPI & Django) backends paired with high-performance React.js frontends."
    },
    {
      icon: Cpu,
      title: "AI-Assisted Development",
      desc: "Leveraging AI engineering tools for automated planning, debugging, and code optimization."
    },
    {
      icon: Layers,
      title: "Modular Web Applications",
      desc: "Experience building and maintaining scalable modular features for business management software."
    },
    {
      icon: Zap,
      title: "Precision Engineering",
      desc: "Clean component-driven architectures, strict API contracts, clean REST endpoints, and robust relational schemas."
    }
  ];

  return (
    <section id="about" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="flex flex-col gap-12">
        
        {/* Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
            // About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            {portfolioData.bio.heading.split('Web Applications')[0]}
            <span className="font-serif italic text-gradient"> Web Applications </span>
            {portfolioData.bio.heading.split('Web Applications')[1]}
          </h2>
        </div>

        {/* Glass Card Summary */}
        <div className="glass-card p-6 sm:p-8 flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          
          <p className="text-base sm:text-lg text-zinc-200 leading-relaxed font-light">
            {portfolioData.bio.summary}
          </p>
          
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {portfolioData.bio.description}
          </p>
        </div>

        {/* Engineering Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={idx}
                className="glass-card p-6 flex flex-col gap-3 group hover:border-white/20 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 text-zinc-300" />
                </div>
                <h3 className="text-base font-medium text-white tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
