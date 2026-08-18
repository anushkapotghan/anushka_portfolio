import React from 'react';
import { experiences } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-3">
            Industry Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light-theme:text-slate-900">
            Work Experience
          </h2>
          <p className="mt-3 text-slate-400 light-theme:text-slate-600 max-w-xl text-sm sm:text-base">
            Enterprise frontend engineering and data integration experience in fast-paced Agile environments.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 light-theme:border-slate-200 relative overflow-hidden group hover:border-cyan-500/50 transition-all duration-300 shadow-xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all"></div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80 light-theme:border-slate-200">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                      <Briefcase className="w-5 h-5" />
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-100 light-theme:text-slate-900">
                      {exp.role}
                    </h3>
                  </div>
                  <div className="mt-2 text-base font-semibold text-cyan-400 light-theme:text-cyan-600 flex items-center gap-2">
                    <span>{exp.company}</span>
                    <span className="text-xs font-normal px-2 py-0.5 rounded bg-slate-800 light-theme:bg-slate-200 text-slate-300 light-theme:text-slate-700">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col md:items-end text-xs text-slate-400 light-theme:text-slate-600 gap-1.5">
                  <span className="flex items-center gap-1 font-mono text-cyan-400">
                    <Calendar className="w-3.5 h-3.5" /> {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {exp.location}
                  </span>
                </div>
              </div>

              <p className="mt-6 text-sm text-slate-300 light-theme:text-slate-700 leading-relaxed font-medium">
                {exp.description}
              </p>

              {/* Bulleted Highlights */}
              <ul className="mt-5 space-y-3">
                {exp.highlights.map((item, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 light-theme:text-slate-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="mt-6 pt-6 border-t border-slate-800/80 light-theme:border-slate-200 flex flex-wrap gap-2 items-center">
                <span className="text-xs font-semibold text-slate-400 mr-2">Skills Used:</span>
                {exp.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900 light-theme:bg-slate-100 text-cyan-300 light-theme:text-cyan-700 border border-slate-800 light-theme:border-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
