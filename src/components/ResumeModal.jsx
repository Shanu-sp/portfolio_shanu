import React from 'react';
import { X, Download, FileText, ExternalLink, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all duration-300">
      <div className="glass-card max-w-3xl w-full max-h-[90vh] flex flex-col relative shadow-2xl border-white/20 overflow-hidden">
        
        {/* Close Button - pinned at top right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-zinc-900/80 backdrop-blur-sm border border-white/10 text-zinc-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal padding & container */}
        <div className="p-6 sm:p-8 flex flex-col flex-1 overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 pr-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-light text-white">
                  Curriculum <span className="font-serif italic text-gradient">Vitae</span>
                </h2>
                <p className="text-xs text-zinc-400 font-mono">
                  {portfolioData.personalInfo.name} • 2026 Edition
                </p>
              </div>
            </div>
          </div>

          {/* Content area: Summary & PDF link */}
          <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-6">
            
            <div className="p-4 rounded-xl bg-zinc-900/80 border border-white/10 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <CheckCircle className="w-4 h-4" />
                <span>Verified Experience Snapshot</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
                Full Stack Developer with hands-on experience in Django, FastAPI, React.js, PostgreSQL, and modern web application development at Bheemverse Innovation Pvt. Ltd.
              </p>
            </div>

            {/* Quick PDF Preview Box */}
            <div className="w-full h-80 rounded-xl border border-white/10 overflow-hidden bg-zinc-950 flex flex-col items-center justify-center gap-4 p-6 text-center shrink-0">
              <FileText className="w-12 h-12 text-zinc-600 animate-pulse" />
              <div className="flex flex-col gap-1 max-w-sm">
                <span className="text-sm font-medium text-white">SHANU_P_EX_RESUME_2026.pdf</span>
                <span className="text-xs text-zinc-500 font-mono">Official PDF Document • 98 KB</span>
              </div>
              <a
                href={portfolioData.personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 border border-white/20 transition-all shadow-md"
              >
                Open Full Document in New Tab
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Modal Footer Actions */}
          <div className="pt-6 border-t border-white/10 flex items-center justify-between mt-6 shrink-0">
            <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
              Direct PDF Download
            </span>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-full text-xs font-medium text-zinc-400 hover:text-white"
              >
                Close
              </button>
              <a
                href={portfolioData.personalInfo.resumeUrl}
                download="SHANU_P_EX_RESUME_2026.pdf"
                className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-black bg-white hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              >
                <Download className="w-4 h-4" />
                Download Resume PDF
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
