import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { ExternalLink, Github, Sparkles, Layers, ArrowUpRight } from 'lucide-react';

export default function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(portfolioData.projects.map(p => p.category))];

  const filteredProjects = filter === 'All'
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
            // Featured Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Projects & <span className="font-serif italic text-gradient">Architectures</span>
          </h2>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                filter === cat
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'bg-zinc-900/80 text-zinc-400 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="glass-card p-6 sm:p-7 flex flex-col justify-between gap-6 cursor-pointer group hover:border-white/30 transition-all transform hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Subtle Conic Glow Effect on Hover */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-36 h-36 bg-gradient-to-tr from-white/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

              <div className="flex flex-col gap-3 z-10">
                {/* Header row */}
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full bg-zinc-900 border border-white/10 text-zinc-400">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    {project.period}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-medium text-white group-hover:text-zinc-100 flex items-center justify-between gap-2">
                  {project.title}
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  {project.description}
                </p>
              </div>

              {/* Footer row with tags and metric */}
              <div className="flex flex-col gap-4 pt-4 border-t border-white/10 z-10">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-mono text-zinc-300 bg-white/[0.04] border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Highlight metric */}
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {project.metrics}
                  </span>
                  <span className="text-zinc-400 hover:text-white underline underline-offset-4 text-[11px]">
                    View details &rarr;
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
