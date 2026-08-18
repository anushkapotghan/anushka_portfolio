import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp, Heart, Code2, Sparkles } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 py-10 border-t border-slate-800/80 light-theme:border-slate-200 bg-slate-950/60 light-theme:bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-bold text-sm text-slate-200 light-theme:text-slate-900">
            Anushka Potghan
          </span>
          <span className="text-xs text-slate-500">•</span>
          <span className="text-xs text-slate-400 light-theme:text-slate-600">
            © {new Date().getFullYear()} All Rights Reserved
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400 light-theme:text-slate-600">
          <span>Crafted with React, Vite & Tailwind CSS</span>
        </div>

        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-slate-900 light-theme:bg-white border border-slate-800 light-theme:border-slate-300 text-slate-300 light-theme:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/50 transition-all shadow-sm"
          title="Back to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
