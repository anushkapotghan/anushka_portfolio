import React from 'react';
import { personalInfo, experiences, projects, education, skills, awardsAndCertifications } from '../data/portfolioData';
import { X, Printer, Download, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-panel w-full max-w-4xl rounded-3xl border border-slate-700/80 light-theme:border-slate-300 shadow-2xl overflow-hidden relative my-8">
        {/* Header Bar */}
        <div className="p-6 bg-slate-900/90 light-theme:bg-slate-100 flex items-center justify-between border-b border-slate-800 light-theme:border-slate-200">
          <div>
            <h3 className="text-xl font-bold text-slate-100 light-theme:text-slate-900">
              Curriculum Vitae – {personalInfo.name}
            </h3>
            <p className="text-xs text-slate-400">Official Resume Document</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 light-theme:bg-slate-200 text-slate-200 light-theme:text-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 light-theme:bg-slate-200 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-8 space-y-6 max-h-[80vh] overflow-y-auto bg-slate-950 light-theme:bg-white text-slate-200 light-theme:text-slate-900 font-sans print:p-0">
          {/* Header section */}
          <div className="text-center pb-6 border-b border-slate-800 light-theme:border-slate-200">
            <h1 className="text-3xl font-extrabold tracking-tight uppercase">{personalInfo.name}</h1>
            <p className="text-sm font-semibold text-cyan-400 mt-1">{personalInfo.subTitle}</p>

            <div className="mt-3 flex flex-wrap justify-center items-center gap-4 text-xs text-slate-400 light-theme:text-slate-600">
              <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {personalInfo.phone}</span>
              <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {personalInfo.email}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {personalInfo.location}</span>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs text-slate-300 light-theme:text-slate-700 leading-relaxed">
              {personalInfo.summary}
            </p>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-3">
              Work Experiences
            </h2>
            {experiences.map((exp, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-xs font-bold text-slate-100 light-theme:text-slate-900">
                    {exp.role} | {exp.company}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-slate-300 light-theme:text-slate-700 space-y-1">
                  {exp.highlights.map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-3">
              Projects
            </h2>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xs font-bold text-slate-100 light-theme:text-slate-900">
                      {proj.title} <span className="font-normal text-slate-400">({proj.role})</span>
                    </h3>
                    <span className="text-[11px] font-mono text-slate-400">{proj.period}</span>
                  </div>
                  <p className="text-xs text-slate-300 light-theme:text-slate-700">{proj.fullDescription}</p>
                  <p className="text-[11px] font-mono text-cyan-400">Tools: {proj.technologies.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-3">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu, idx) => (
                <div key={idx} className="flex justify-between items-start text-xs">
                  <div>
                    <h3 className="font-bold text-slate-100 light-theme:text-slate-900">{edu.institution}</h3>
                    <p className="text-slate-300 light-theme:text-slate-700">{edu.degree}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-bold text-cyan-400">{edu.scoreLabel}: {edu.score}</span>
                    <span className="block text-[10px] text-slate-400">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1 mb-2">
              Technical & Soft Skills
            </h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {Object.entries(skills).map(([key, val]) => (
                <div key={key}>
                  <strong className="text-slate-300">{key}:</strong>{' '}
                  <span className="text-slate-400">{val.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
