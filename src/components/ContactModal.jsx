import React, { useState } from 'react';
import { X, Mail, Phone, Send, Check, Copy, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const formspreeId = portfolioData.personalInfo.formspreeId;
    if (!formspreeId) {
      setError('Formspree Form ID is not configured in portfolioData.js.');
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => {
          setSubmitted(false);
          onClose();
        }, 3000);
      } else {
        const data = await response.json();
        setError(data.errors?.[0]?.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please check your internet connection.');
    } finally {
      setSubmitting(false);
    }
  };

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
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4 pr-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-light text-white">
                  Initiate <span className="font-serif italic text-gradient">Conversation</span>
                </h2>
                <p className="text-xs text-zinc-400 font-mono">
                  Direct connection line to Shanu SP
                </p>
              </div>
            </div>
          </div>

          {/* Quick Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Email Box */}
            <div className="p-4 rounded-xl bg-zinc-900/90 border border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 overflow-hidden">
                <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">Email</span>
                  <span className="text-xs text-zinc-200 truncate">{portfolioData.personalInfo.email}</span>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors shrink-0"
                title="Copy Email"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Box */}
            <a
              href={`tel:${portfolioData.personalInfo.phone.replace(/\s+/g, '')}`}
              className="p-4 rounded-xl bg-zinc-900/90 border border-white/10 flex items-center gap-3 hover:border-white/20 transition-all text-decoration-none"
            >
              <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-zinc-500 uppercase">Phone</span>
                <span className="text-xs text-zinc-200">{portfolioData.personalInfo.phone}</span>
              </div>
            </a>
          </div>

          {/* Form Submission */}
          {submitted ? (
            <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex flex-col items-center justify-center gap-3 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-medium text-white">Message Transmitted</h3>
              <p className="text-xs text-zinc-300 font-light">
                Thank you for reaching out. Shanu will respond to your query shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 flex flex-col gap-1.5">
                  <label className="text-xs font-mono text-zinc-400">Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-white/30"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-1.5">
                  <label className="text-xs font-mono text-zinc-400">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono text-zinc-400">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share project details or inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-white text-xs placeholder:text-zinc-600 focus:outline-none focus:border-white/30 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-xs font-semibold text-black bg-white hover:bg-zinc-200 transition-all shadow-lg mt-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                {submitting ? 'Transmitting Message...' : 'Send Message'}
              </button>

              {error && (
                <p className="text-red-400 text-xs font-mono text-center mt-2">
                  {error}
                </p>
              )}
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
