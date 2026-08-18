import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import {
  Sparkles,
  ArrowRight,
  Code,
  MapPin,
  Mail,
  Award,
  Terminal,
  Cpu,
  Layers
} from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Hero({ onOpenResume }) {
  const roles = [
    'AI & Data Science Specialist',
    'Frontend Developer Intern @ Tata Motors',
    'NLP & Resume Screening Engineer',
    'UI/UX Optimization Craftsperson'
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const targetRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(targetRole.substring(0, displayedText.length + 1));
        if (displayedText === targetRole) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayedText(targetRole.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 light-theme:bg-white border border-cyan-500/30 light-theme:border-cyan-400/40 text-cyan-400 text-xs font-semibold shadow-lg shadow-cyan-500/10 mb-6 animate-pulse-slow">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          <span>Available for AI, Data Science & Frontend Roles in Pune / Remote</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 light-theme:text-slate-900 leading-tight">
              Hi, I'm{' '}
              <span className="gradient-text font-black">
                {personalInfo.name}
              </span>
            </h1>

            {/* Dynamic Typewriter */}
            <div className="h-10 mt-3 flex items-center gap-2 text-lg sm:text-xl lg:text-2xl font-semibold text-cyan-400 light-theme:text-cyan-600">
              <Terminal className="w-6 h-6 text-purple-400 shrink-0" />
              <span>{displayedText}</span>
              <span className="w-0.5 h-6 bg-cyan-400 animate-pulse"></span>
            </div>

            <p className="mt-6 text-base sm:text-lg text-slate-300 light-theme:text-slate-600 max-w-2xl leading-relaxed">
              {personalInfo.summary}
            </p>

            {/* Location & Quick Contact */}
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium text-slate-400 light-theme:text-slate-600">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 light-theme:bg-slate-200/70 border border-slate-800 light-theme:border-slate-300">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" /> {personalInfo.location}
              </span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 light-theme:bg-slate-200/70 border border-slate-800 light-theme:border-slate-300 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> {personalInfo.email}
              </a>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-xl shadow-cyan-500/25 hover:scale-105 active:scale-95 transition-all"
              >
                <Code className="w-4 h-4" /> Explore Work & Projects
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Social Connects */}
            <div className="mt-8 flex items-center gap-4 pt-6 border-t border-slate-800/80 light-theme:border-slate-200 w-full">
              <span className="text-xs text-slate-400 font-medium">Connect:</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 light-theme:bg-slate-100 border border-slate-800 light-theme:border-slate-300 text-slate-300 light-theme:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 light-theme:bg-slate-100 border border-slate-800 light-theme:border-slate-300 text-slate-300 light-theme:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl bg-slate-900/80 light-theme:bg-slate-100 border border-slate-800 light-theme:border-slate-300 text-slate-300 light-theme:text-slate-700 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Feature Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 opacity-30 blur-xl animate-pulse-slow"></div>

            <div className="relative glass-panel p-6 sm:p-8 rounded-3xl border border-slate-700/60 light-theme:border-slate-200 shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800 light-theme:border-slate-200">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  <span className="text-sm font-bold text-slate-200 light-theme:text-slate-800">
                    Tech Profile Snapshot
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Ready to Deploy
                </span>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                {personalInfo.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-900/80 light-theme:bg-slate-50 border border-slate-800/80 light-theme:border-slate-200 hover:border-cyan-500/40 transition-all"
                  >
                    <span className="block text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                      {metric.value}
                    </span>
                    <span className="text-xs font-medium text-slate-400 light-theme:text-slate-600 mt-1 block">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Special Spotlight */}
              <div className="mt-5 p-4 rounded-2xl bg-gradient-to-br from-indigo-950/40 to-slate-900/90 light-theme:from-indigo-50 light-theme:to-slate-100 border border-indigo-500/30 flex items-start gap-3">
                <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-200 light-theme:text-slate-900">
                    Tata Motors Internship Experience
                  </h4>
                  <p className="text-xs text-slate-300 light-theme:text-slate-600 mt-1 leading-snug">
                    Built enterprise React interfaces & integrated data analytics workflows for business reporting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
