import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import { Code, ExternalLink, Utensils, Play, Cpu, Layers, Sparkles } from 'lucide-react';

export default function Projects({ onOpenCanteenDemo }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'AI & NLP', 'Web Application'];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-3">
            Featured Portfolio & Demos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light-theme:text-slate-900">
            Featured Software Projects
          </h2>
          <p className="mt-3 text-slate-400 light-theme:text-slate-600 max-w-xl text-sm sm:text-base">
            Engineered with modern frontend technology, natural language processing, and high-performance databases.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900/80 light-theme:bg-slate-100 border border-slate-800 light-theme:border-slate-300">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 light-theme:text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 light-theme:border-slate-200 flex flex-col justify-between group hover:border-cyan-500/50 transition-all duration-300 shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-cyan-500/10 via-purple-500/10 to-transparent rounded-full blur-2xl group-hover:opacity-100 transition-opacity"></div>

              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800/80 light-theme:border-slate-200">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{project.period}</span>
                </div>

                <h3 className="text-2xl font-bold text-slate-100 light-theme:text-slate-900 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <span className="text-xs font-semibold text-purple-400 block mt-1">
                  Role: {project.role}
                </span>

                <p className="mt-4 text-sm text-slate-300 light-theme:text-slate-700 leading-relaxed">
                  {project.fullDescription}
                </p>

                {/* Key Metrics */}
                <div className="mt-4 p-3 rounded-xl bg-slate-900/80 light-theme:bg-slate-50 border border-slate-800 light-theme:border-slate-200 text-xs font-medium text-cyan-300 light-theme:text-cyan-700 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{project.metrics}</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800/80 light-theme:border-slate-200">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light-theme:bg-slate-100 text-slate-300 light-theme:text-slate-700 border border-slate-800 light-theme:border-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Interactive Play Button */}

                {project.interactiveDemoType === 'canteen-prebook' && (
                  <button
                    onClick={onOpenCanteenDemo}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-xs text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-md shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <Utensils className="w-4 h-4" /> Launch Canteen Pre-booking Simulator
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
