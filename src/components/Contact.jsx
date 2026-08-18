import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 light-theme:text-slate-900">
            Let's Build Something Together
          </h2>
          <p className="mt-3 text-slate-400 light-theme:text-slate-600 max-w-xl text-sm sm:text-base">
            Open for AI & Data Science opportunities, Frontend Development roles, or collaborative engineering projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 light-theme:border-slate-200 shadow-xl">
              <h3 className="text-xl font-bold text-slate-100 light-theme:text-slate-900 mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Email Address</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm font-semibold text-slate-200 light-theme:text-slate-800 hover:text-cyan-400 transition-colors"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Phone</span>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-sm font-semibold text-slate-200 light-theme:text-slate-800 hover:text-cyan-400 transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block">Location</span>
                    <span className="text-sm font-semibold text-slate-200 light-theme:text-slate-800">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Copy Email CTA */}
              <button
                onClick={copyEmail}
                className="mt-8 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold bg-slate-900 light-theme:bg-slate-100 text-slate-300 light-theme:text-slate-800 border border-slate-800 light-theme:border-slate-300 hover:border-cyan-500/50 transition-all"
              >
                <Copy className="w-4 h-4 text-cyan-400" />
                {copied ? 'Email Copied to Clipboard!' : 'Copy Email Address'}
              </button>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 light-theme:border-slate-200 shadow-xl">
              <h3 className="text-xl font-bold text-slate-100 light-theme:text-slate-900 mb-6">
                Send a Direct Message
              </h3>

              {submitted ? (
                <div className="py-12 flex flex-col items-center text-center animate-in zoom-in-95">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-100 light-theme:text-slate-900">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-slate-400 mt-2">
                    Thank you for reaching out. Anushka will respond to your email promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-slate-300 light-theme:text-slate-700 block mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-3.5 rounded-xl bg-slate-900/90 light-theme:bg-slate-50 border border-slate-800 light-theme:border-slate-300 text-xs text-slate-200 light-theme:text-slate-900 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-300 light-theme:text-slate-700 block mb-1.5">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-3.5 rounded-xl bg-slate-900/90 light-theme:bg-slate-50 border border-slate-800 light-theme:border-slate-300 text-xs text-slate-200 light-theme:text-slate-900 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 light-theme:text-slate-700 block mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full p-3.5 rounded-xl bg-slate-900/90 light-theme:bg-slate-50 border border-slate-800 light-theme:border-slate-300 text-xs text-slate-200 light-theme:text-slate-900 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                      placeholder="Opportunity / Collaboration"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 light-theme:text-slate-700 block mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-3.5 rounded-xl bg-slate-900/90 light-theme:bg-slate-50 border border-slate-800 light-theme:border-slate-300 text-xs text-slate-200 light-theme:text-slate-900 outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                      placeholder="Hello Anushka, I'd like to discuss..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-lg shadow-cyan-500/25 disabled:opacity-50 transition-all"
                  >
                    {isSubmitting ? (
                      'Sending Message...'
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Direct Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
