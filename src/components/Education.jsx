import React from 'react';
import { education, awardsAndCertifications } from '../data/portfolioData';
import { GraduationCap, Award, Calendar, MapPin, Trophy, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Education Timeline Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-3">
            Academic Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light-theme:text-slate-900">
            Education & Academic Credentials
          </h2>
          <p className="mt-3 text-slate-400 light-theme:text-slate-600 max-w-xl text-sm sm:text-base">
            Formal degrees in Computer Science Engineering with specialization in AI & Data Science.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 light-theme:border-slate-200 flex flex-col justify-between hover:border-cyan-500/40 transition-all duration-300 shadow-xl relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800 light-theme:border-slate-200">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 light-theme:bg-slate-200 text-slate-300 light-theme:text-slate-700">
                    {edu.period}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-100 light-theme:text-slate-900">
                  {edu.degree}
                </h3>
                <h4 className="text-sm font-semibold text-cyan-400 light-theme:text-cyan-600 mt-1">
                  {edu.institution}
                </h4>

                <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5" /> {edu.location}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800 light-theme:border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">{edu.scoreLabel} Score:</span>
                  <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 font-mono">
                    {edu.score}
                  </span>
                </div>

                <span className="text-xs font-medium px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {edu.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Awards & Certifications Spotlight */}
        <div className="mt-16 max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800 light-theme:border-slate-200">
            <h3 className="text-xl font-bold text-slate-100 light-theme:text-slate-900 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" /> Honors, Awards & Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awardsAndCertifications.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-3xl border border-slate-800 light-theme:border-slate-200 flex items-start gap-4 hover:border-amber-500/40 transition-all shadow-lg"
              >
                <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/30 shrink-0">
                  {item.type === 'Award' ? <Trophy className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
                </div>

                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {item.type}
                  </span>
                  <h4 className="text-base font-bold text-slate-100 light-theme:text-slate-900 mt-1">
                    {item.title}
                  </h4>
                  <span className="text-xs font-semibold text-cyan-400 block mt-0.5">
                    {item.event}
                  </span>
                  <p className="text-xs text-slate-400 light-theme:text-slate-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
