import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FileText, Mail, Github, Linkedin, Sparkles, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenContact, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['hero', 'about', 'experience', 'projects', 'skills'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills', href: '#skills', id: 'skills' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 transition-all duration-300">
      <nav 
        className={`w-full max-w-4xl rounded-full border transition-all duration-500 flex items-center justify-between px-4 py-2.5 ${
          scrolled 
            ? 'bg-black/75 backdrop-blur-xl border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.8)]' 
            : 'bg-black/40 backdrop-blur-md border-white/10'
        }`}
      >
        {/* Logo / Brand */}
        <a 
          href="#hero" 
          className="flex items-center gap-2.5 pl-2 text-white font-semibold group cursor-pointer text-decoration-none"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-zinc-700 to-white flex items-center justify-center text-black font-bold text-sm shadow-md group-hover:scale-105 transition-transform">
            SP
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium tracking-tight text-white group-hover:text-zinc-300 transition-colors">
              {portfolioData.personalInfo.name}
            </span>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Available for work
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-1 bg-white/[0.04] p-1 rounded-full border border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === link.id
                  ? 'bg-white text-black shadow-sm font-semibold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA Actions */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-white/10 rounded-full transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </button>
          
          <button
            onClick={onOpenContact}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-black bg-white hover:bg-zinc-200 rounded-full transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-black" />
            Contact
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-white focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-4 right-4 bg-zinc-950/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-4 flex flex-col gap-3 shadow-2xl md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeSection === link.id
                  ? 'bg-white text-black font-semibold'
                  : 'text-zinc-300 hover:bg-white/5'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="h-px bg-white/10 my-1"></div>
          <div className="flex gap-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenResume(); }}
              className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 border border-white/10 rounded-xl"
            >
              <FileText className="w-4 h-4" />
              Resume
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenContact(); }}
              className="flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold text-black bg-white rounded-xl"
            >
              <Sparkles className="w-4 h-4" />
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
