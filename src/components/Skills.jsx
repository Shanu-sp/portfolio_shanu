import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Code, Layout, Server, Bot, Wrench, CheckCircle } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', name: 'All Stack', icon: Code },
    { id: 'agenticAI', name: 'Agentic AI & Engineering', icon: Bot },
    { id: 'backend', name: 'Backend & Databases', icon: Server },
    { id: 'frontend', name: 'Frontend Engineering', icon: Layout },
    { id: 'programming', name: 'Core Languages', icon: Code },
    { id: 'tools', name: 'Developer Tools', icon: Wrench },
  ];

  const skillGroups = [
    {
      id: 'agenticAI',
      title: 'Agentic AI Workflows',
      icon: Bot,
      skills: portfolioData.skills.agenticAI,
      description: 'AI-assisted development, prompt engineering, solution planning, and code inspection.'
    },
    {
      id: 'backend',
      title: 'Backend & Databases',
      icon: Server,
      skills: portfolioData.skills.backend,
      description: 'Microservices, REST APIs, Python ORMs, PostgreSQL schemas, and migration pipelines.'
    },
    {
      id: 'frontend',
      title: 'Frontend Engineering',
      icon: Layout,
      skills: portfolioData.skills.frontend,
      description: 'Modern component-driven UI, state management, glassmorphism, and responsive layouts.'
    },
    {
      id: 'programming',
      title: 'Core Programming',
      icon: Code,
      skills: portfolioData.skills.programming,
      description: 'Object-oriented programming, data structures, and asynchronous flow control.'
    },
    {
      id: 'tools',
      title: 'Tools & DevOps',
      icon: Wrench,
      skills: portfolioData.skills.tools,
      description: 'Version control, API testing, bundle builds, and agile collaboration tools.'
    }
  ];

  const displayGroups = activeTab === 'all'
    ? skillGroups
    : skillGroups.filter(g => g.id === activeTab);

  return (
    <section id="skills" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="flex flex-col gap-12">
        
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono tracking-widest text-zinc-400 uppercase">
            // Tech Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-white">
            Technical <span className="font-serif italic text-gradient">Arsenal</span>
          </h2>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-zinc-950 border border-white/10">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  activeTab === cat.id
                    ? 'bg-white text-black font-semibold shadow-md'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div 
                key={group.id}
                className="glass-card p-6 flex flex-col gap-4 group hover:border-white/20 transition-all"
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white">
                    <GroupIcon className="w-4 h-4 text-zinc-300" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white">{group.title}</h3>
                    <p className="text-xs text-zinc-500 font-light">{group.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {group.skills.map((skill) => (
                    <div 
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-white/10 text-xs font-mono text-zinc-200 hover:border-white/30 hover:text-white transition-all"
                    >
                      <CheckCircle className="w-3 h-3 text-zinc-400" />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
