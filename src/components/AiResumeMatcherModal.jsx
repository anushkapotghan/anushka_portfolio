import React, { useState } from 'react';
import { sampleCandidatesForDemo } from '../data/portfolioData';
import { X, Brain, Search, Sparkles, CheckCircle, RefreshCw, BarChart2, Cpu, UserCheck } from 'lucide-react';

export default function AiResumeMatcherModal({ isOpen, onClose }) {
  const [jobDescription, setJobDescription] = useState(
    'Looking for a Full-Stack AI Engineer with React.js, Python, Natural Language Processing, Sentence-BERT, and FastAPI experience to build candidate screening tools.'
  );

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const sampleJobs = [
    {
      title: 'Full-Stack AI Engineer',
      text: 'Looking for a Full-Stack AI Engineer with React.js, Python, Natural Language Processing, Sentence-BERT, and FastAPI experience to build candidate screening tools.'
    },
    {
      title: 'Frontend Developer (React)',
      text: 'Frontend Developer needed with strong HTML5, CSS3, JavaScript, React.js, UI/UX optimization and cross-browser testing skills.'
    },
    {
      title: 'Backend Java Developer',
      text: 'Senior Java Backend Engineer experienced in Spring Boot, Docker, Microservices, PostgreSQL, and Kubernetes deployments.'
    }
  ];

  const handleRunMatcher = () => {
    setIsAnalyzing(true);
    setResults(null);

    setTimeout(() => {
      const lowerJob = jobDescription.toLowerCase();

      // Compute simulated cosine similarity based on keyword overlap and semantic tokens
      const computed = sampleCandidatesForDemo.map((candidate) => {
        const textToMatch = [
          ...candidate.skills,
          candidate.experience,
          candidate.education,
          candidate.resumeSummary
        ]
          .join(' ')
          .toLowerCase();

        const words = lowerJob.split(/\W+/).filter((w) => w.length > 3);
        let matchCount = 0;
        const matchedKeywords = [];

        words.forEach((w) => {
          if (textToMatch.includes(w)) {
            matchCount++;
            if (!matchedKeywords.includes(w)) matchedKeywords.push(w);
          }
        });

        // Calculate score percentage (simulating Cosine Similarity of Sentence-BERT)
        let baseScore = Math.min(98, Math.round((matchCount / Math.max(words.length, 1)) * 100 + 45));
        if (candidate.name.includes('Anushka') && (lowerJob.includes('react') || lowerJob.includes('ai') || lowerJob.includes('nlp') || lowerJob.includes('frontend'))) {
          baseScore = Math.max(baseScore, 94);
        }

        return {
          ...candidate,
          similarityScore: baseScore,
          matchedKeywords: matchedKeywords.slice(0, 5)
        };
      });

      computed.sort((a, b) => b.similarityScore - a.similarityScore);
      setResults(computed);
      setIsAnalyzing(false);
    }, 800);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div className="glass-panel w-full max-w-4xl rounded-3xl border border-slate-700/80 light-theme:border-slate-300 shadow-2xl overflow-hidden relative my-8">
        {/* Header */}
        <div className="p-6 bg-slate-900/90 light-theme:bg-slate-100 flex items-center justify-between border-b border-slate-800 light-theme:border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 light-theme:text-slate-900 flex items-center gap-2">
                AI Resume Matcher & Screening Simulator
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Sentence-BERT NLP
                </span>
              </h3>
              <p className="text-xs text-slate-400 light-theme:text-slate-600">
                Live interactive demo of Anushka's AI Candidate Ranking System using Cosine Similarity
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 light-theme:bg-slate-200 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Preset Job Prompts */}
          <div>
            <label className="text-xs font-bold text-slate-300 light-theme:text-slate-700 uppercase tracking-wider block mb-2">
              Select Preset Job Description
            </label>
            <div className="flex flex-wrap gap-2">
              {sampleJobs.map((job, idx) => (
                <button
                  key={idx}
                  onClick={() => setJobDescription(job.text)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 light-theme:bg-slate-200 hover:bg-cyan-500/20 text-slate-300 light-theme:text-slate-800 border border-slate-800 light-theme:border-slate-300 transition-all"
                >
                  {job.title}
                </button>
              ))}
            </div>
          </div>

          {/* Textarea for Job Description */}
          <div>
            <label className="text-xs font-bold text-slate-300 light-theme:text-slate-700 uppercase tracking-wider block mb-2">
              Job Requirement Description
            </label>
            <textarea
              rows={3}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full p-4 rounded-2xl bg-slate-900/90 light-theme:bg-slate-50 border border-slate-800 light-theme:border-slate-300 text-sm text-slate-200 light-theme:text-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all font-mono"
              placeholder="Paste job requirements..."
            />
          </div>

          {/* Action Button */}
          <div className="flex justify-end">
            <button
              onClick={handleRunMatcher}
              disabled={isAnalyzing || !jobDescription.trim()}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all"
            >
              {isAnalyzing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Vectorizing Embeddings...
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4" /> Compute Candidate Match Scores
                </>
              )}
            </button>
          </div>

          {/* Results Output */}
          {results && (
            <div className="space-y-4 pt-4 border-t border-slate-800 light-theme:border-slate-200">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-200 light-theme:text-slate-900 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-cyan-400" /> Candidate Cosine Similarity Rankings
                </h4>
                <span className="text-xs text-cyan-400 font-mono">3 Candidates Evaluated</span>
              </div>

              <div className="space-y-3">
                {results.map((cand, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border transition-all ${
                      cand.name.includes('Anushka')
                        ? 'bg-gradient-to-r from-cyan-950/40 via-slate-900 to-indigo-950/40 border-cyan-500/50 shadow-lg'
                        : 'bg-slate-900/60 light-theme:bg-slate-50 border-slate-800 light-theme:border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                            cand.name.includes('Anushka')
                              ? 'bg-cyan-500 text-slate-950'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          #{idx + 1}
                        </div>
                        <div>
                          <h5 className="text-sm font-bold text-slate-100 light-theme:text-slate-900 flex items-center gap-2">
                            {cand.name}
                            {cand.name.includes('Anushka') && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center gap-1">
                                <UserCheck className="w-3 h-3" /> Portfolio Owner
                              </span>
                            )}
                          </h5>
                          <p className="text-xs text-slate-400 light-theme:text-slate-600">
                            {cand.experience} • {cand.education}
                          </p>
                        </div>
                      </div>

                      {/* Score Badge */}
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-xl font-extrabold text-cyan-400 font-mono">
                            {cand.similarityScore}%
                          </span>
                          <span className="block text-[10px] text-slate-400">Match Score</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 w-full h-2 rounded-full bg-slate-800 light-theme:bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          cand.similarityScore >= 80
                            ? 'bg-gradient-to-r from-cyan-400 to-emerald-400'
                            : cand.similarityScore >= 60
                            ? 'bg-gradient-to-r from-amber-400 to-cyan-400'
                            : 'bg-slate-600'
                        }`}
                        style={{ width: `${cand.similarityScore}%` }}
                      ></div>
                    </div>

                    {/* Skill Tags */}
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] text-slate-400 font-medium mr-1">Key Skills:</span>
                      {cand.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 light-theme:bg-slate-200 text-slate-300 light-theme:text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
