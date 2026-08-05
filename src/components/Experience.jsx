import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
            // Work Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Professional <span className="font-serif italic text-gradient">Trajectory</span>
          </h2>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-6 flex flex-col gap-10">
          {portfolioData.experience.map((exp, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-8 group">
              
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[9px] top-9 sm:top-10 w-4 h-4 rounded-full bg-zinc-950 border-2 border-zinc-500 group-hover:border-white group-hover:bg-white transition-all shadow-[0_0_10px_rgba(255,255,255,0.3)]" />

              {/* Experience Card */}
              <div className="glass-card p-6 sm:p-8 flex flex-col gap-4">
                
                {/* Role Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium mt-0.5">
                      <Briefcase className="w-4 h-4 text-zinc-400" />
                      <span>{exp.company}</span>
                      <span className="text-xs text-zinc-500">• {exp.type}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-white/10">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-zinc-400">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Accomplishments Bullets */}
                <ul className="flex flex-col gap-2.5 pt-2">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-sm text-zinc-300 font-light leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
