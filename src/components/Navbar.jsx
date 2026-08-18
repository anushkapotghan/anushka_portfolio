import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, FileText, Sparkles, Code2 } from 'lucide-react';

export default function Navbar({ isLightMode, setIsLightMode, onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects & Demos', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-slate-950/80 light-theme:bg-white/80 backdrop-blur-md border-b border-slate-800/60 light-theme:border-slate-200 shadow-lg'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#about" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-[2px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-slate-950 light-theme:bg-white rounded-[10px] flex items-center justify-center">
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 text-sm">
                AP
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-100 light-theme:text-slate-900 text-lg tracking-tight group-hover:text-cyan-400 transition-colors">
              Anushka Potghan
            </span>
            <span className="text-xs text-cyan-400/90 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AI & Web Engineer
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 light-theme:bg-slate-100/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-slate-800/80 light-theme:border-slate-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 light-theme:text-slate-700 hover:text-cyan-400 light-theme:hover:text-cyan-600 hover:bg-slate-800/50 light-theme:hover:bg-white/80 transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setIsLightMode(!isLightMode)}
            className="p-2.5 rounded-xl bg-slate-900/80 light-theme:bg-slate-100 border border-slate-800 light-theme:border-slate-300 text-slate-300 light-theme:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/50 transition-all shadow-sm"
            title="Toggle Theme"
          >
            {isLightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          <button
            onClick={onOpenResume}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-md shadow-cyan-500/20 hover:scale-105 active:scale-95 transition-all"
          >
            <FileText className="w-4 h-4" /> View Resume
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setIsLightMode(!isLightMode)}
            className="p-2 rounded-lg bg-slate-900 light-theme:bg-slate-100 border border-slate-800 light-theme:border-slate-300 text-slate-300 light-theme:text-slate-700"
          >
            {isLightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 light-theme:bg-slate-100 border border-slate-800 light-theme:border-slate-300 text-slate-300 light-theme:text-slate-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel mt-2 mx-4 p-5 rounded-2xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 light-theme:text-slate-800 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-800 light-theme:border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-indigo-600"
            >
              <FileText className="w-4 h-4" /> View Resume
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
