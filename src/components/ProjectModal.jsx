import React from 'react';
import { X, ExternalLink, Github, Sparkles } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all duration-300">
      <div className="glass-card max-w-2xl w-full max-h-[90vh] flex flex-col relative shadow-2xl border-white/20 overflow-hidden">
        
        {/* Close Button - pinned at top right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-zinc-900/80 backdrop-blur-sm border border-white/10 text-zinc-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Inner Scrollable Container */}
        <div className="overflow-y-auto p-6 sm:p-8 flex flex-col gap-6">
          
          {/* Modal Header */}
          <div className="flex flex-col gap-2 pt-2 pr-8">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-zinc-900 border border-white/10 text-zinc-400">
                {project.category}
              </span>
              <span className="text-xs font-mono text-zinc-500">
                {project.period}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              {project.title}
            </h2>
          </div>

          {/* Highlight Metric Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-zinc-900 via-zinc-900/50 to-zinc-900 border border-white/10 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-zinc-400 font-mono">Key Milestone</span>
              <span className="text-sm font-medium text-white">{project.metrics}</span>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              // Architecture & Overview
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              {project.detailedDescription || project.description}
            </p>
          </div>

          {/* Technologies Used */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              // Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-zinc-900 border border-white/10 text-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Link */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3 flex-wrap">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              Close
            </button>
            
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all shadow-md ${
                  project.liveLink
                    ? 'bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:border-white/20 hover:bg-zinc-800/50'
                    : 'text-black bg-white hover:bg-zinc-200'
                }`}
              >
                <Github className="w-4 h-4" />
                {project.liveLink ? 'Repository' : 'View Repository'}
                {!project.liveLink && <ExternalLink className="w-3.5 h-3.5" />}
              </a>
            )}

            {project.additionalLinks?.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all shadow-md bg-zinc-900 border border-white/10 text-zinc-300 hover:text-white hover:border-white/20 hover:bg-zinc-800/50"
              >
                {item.label}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}

            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold text-black bg-white hover:bg-zinc-200 transition-all shadow-md"
              >
                Live Demo
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
