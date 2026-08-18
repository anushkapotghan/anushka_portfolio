import React, { useState } from 'react';
import { skills } from '../data/portfolioData';
import { Cpu, Layout, Database, Wrench, Users, CheckCircle } from 'lucide-react';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', ...Object.keys(skills)];

  const categoryIcons = {
    'AI & Data Science': <Cpu className="w-4 h-4 text-cyan-400" />,
    'Frontend & UI/UX': <Layout className="w-4 h-4 text-indigo-400" />,
    'Programming & Databases': <Database className="w-4 h-4 text-emerald-400" />,
    'Tools & Platforms': <Wrench className="w-4 h-4 text-amber-400" />
  };

  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-3">
            Technical Matrix
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light-theme:text-slate-900">
            Skills & Competencies
          </h2>
          <p className="mt-3 text-slate-400 light-theme:text-slate-600 max-w-xl text-sm sm:text-base">
            Comprehensive skill set bridging Artificial Intelligence, Data Science, and Frontend Web Engineering.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 max-w-3xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                    : 'bg-slate-900/80 light-theme:bg-slate-100 text-slate-400 hover:text-slate-200 border border-slate-800 light-theme:border-slate-300'
                }`}
              >
                {categoryIcons[cat]}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skills)
            .filter(([catName]) => activeTab === 'All' || activeTab === catName)
            .map(([catName, skillList], idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-3xl border border-slate-800 light-theme:border-slate-200 hover:border-cyan-500/40 transition-all duration-300 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-800 light-theme:border-slate-200">
                    <div className="p-2 rounded-xl bg-slate-900 light-theme:bg-slate-100 border border-slate-800 light-theme:border-slate-300">
                      {categoryIcons[catName] || <Cpu className="w-4 h-4 text-cyan-400" />}
                    </div>
                    <h3 className="text-base font-bold text-slate-100 light-theme:text-slate-900">
                      {catName}
                    </h3>
                  </div>

                  <ul className="space-y-2.5">
                    {skillList.map((skill, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-center justify-between text-xs font-medium text-slate-300 light-theme:text-slate-700 p-2 rounded-xl bg-slate-900/60 light-theme:bg-slate-50 border border-slate-800/60 light-theme:border-slate-200 hover:border-cyan-500/30 transition-all"
                      >
                        <span className="flex items-center gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
        </div>

        {/* Soft Skills Banner */}
        <div className="mt-12 glass-panel p-6 rounded-3xl border border-slate-800 light-theme:border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 text-white shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-100 light-theme:text-slate-900">
                Core Engineering & Leadership Attributes
              </h4>
              <p className="text-xs text-slate-400 light-theme:text-slate-600 mt-1">
                Data Structures, Computer Networks, Agile Team-Collaboration, Problem Solving, Communication & Time Management
              </p>
            </div>
          </div>
          <span className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-purple-500/10 text-purple-300 border border-purple-500/20 shrink-0">
            Agile & Cross-Functional Ready
          </span>
        </div>
      </div>
    </section>
  );
}
