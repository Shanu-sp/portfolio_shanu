import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';

export default function Certifications() {
  return (
    <section id="credentials" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
            // Credentials & Growth
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Education & <span className="font-serif italic text-gradient">Certifications</span>
          </h2>
        </div>

        {/* Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Education Section */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <GraduationCap className="w-5 h-5 text-zinc-300" />
              <h3 className="text-lg font-medium text-white">
                Education & Degree
              </h3>
            </div>

            {portfolioData.education.map((edu, idx) => (
              <div key={idx} className="glass-card p-6 flex flex-col gap-3">
                <h4 className="text-base font-semibold text-white">
                  {edu.degree}
                </h4>
                <p className="text-xs text-zinc-300 font-light">
                  {edu.institution}
                </p>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-2 border-t border-white/5">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications Section */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <Award className="w-5 h-5 text-zinc-300" />
              <h3 className="text-lg font-medium text-white">
                Professional Certifications
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              {portfolioData.certifications.map((cert, idx) => (
                <div key={idx} className="glass-card p-5 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0 text-white mt-0.5">
                    <Award className="w-4 h-4 text-zinc-300" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs sm:text-sm text-zinc-200 font-medium">
                      {cert}
                    </p>
                    <span className="text-[11px] font-mono text-zinc-500">
                      Verified Credential
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
