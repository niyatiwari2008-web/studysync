import React, { useState, useEffect } from 'react';
import {
  BrainCircuit,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Calendar,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Play,
  RotateCcw,
  BookOpen,
  Headphones,
  Users
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';

export const LandingHero: React.FC = () => {
  const { setActiveTab, setIsHeroLandingView, academicHealthScore, backlog, totalBacklogHours } = useStudySync();
  const [typedText, setTypedText] = useState('');
  const fullText = "Never fall behind again.";

  useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      if (idx <= fullText.length) {
        setTypedText(fullText.slice(0, idx));
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 90);
    return () => clearInterval(interval);
  }, []);

  const handleLaunch = () => {
    setIsHeroLandingView(false);
    setActiveTab('dashboard');
  };

  return (
    <div className="relative min-h-[90vh] flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Top Banner Tag */}
      <div className="mx-auto max-w-4xl text-center pt-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 backdrop-blur-md mb-6 shadow-glow-teal animate-bounce">
          <Sparkles className="h-4 w-4 text-cyan-400" />
          <span className="text-xs font-semibold text-cyan-300">
            The Autonomous AI Academic Copilot & Backlog Engine
          </span>
        </div>

        {/* Hero Title with Gradient Text */}
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
          Master Your Syllabus.{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-rose-400 bg-clip-text text-transparent">
            Conquer the Backlog.
          </span>
        </h1>

        {/* Typing-Effect Tagline */}
        <div className="mt-4 h-8 flex items-center justify-center">
          <p className="text-lg sm:text-2xl font-medium text-slate-300">
            {typedText}
            <span className="inline-block w-2 h-6 bg-cyan-400 ml-1 animate-pulse" />
          </p>
        </div>

        <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Students don't fail from lack of willpower — they fail because academic info is fragmented and backlog stays invisible until it's unmanageable. StudySync's AI ingests your syllabus, tracks progress, reasons over delays, and actively plans your day.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={handleLaunch}
            className="group relative flex items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-8 py-4 text-sm font-bold text-white shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
          >
            <span>Launch Command Center</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            <div className="absolute -inset-0.5 rounded-2xl bg-cyan-400/40 blur-sm opacity-50 group-hover:opacity-100 transition-opacity -z-10" />
          </button>

          <button
            onClick={() => {
              setIsHeroLandingView(false);
              setActiveTab('backlog');
            }}
            className="flex items-center gap-2 rounded-2xl border border-rose-500/30 bg-rose-950/20 hover:bg-rose-900/40 px-6 py-4 text-sm font-semibold text-rose-300 backdrop-blur-md transition-all"
          >
            <AlertTriangle className="h-4 w-4 text-rose-400" />
            <span>Try Backlog Triage Matrix</span>
          </button>
        </div>
      </div>

      {/* Interactive Feature Cards */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto w-full">
        {/* Feature 1 */}
        <div className="glass-card rounded-2xl p-6 border border-cyan-500/20 hover:border-cyan-500/50 transition-all group">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 mb-4 group-hover:scale-110 transition-transform">
            <Zap className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-white mb-2">
            AI-Ingested Syllabus & Auto-Backlog
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Paste your syllabus raw text or PDF. StudySync extracts topics, weightages, and exams. Missed dates automatically compute into an intuitive urgency matrix.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-cyan-400 font-semibold">
            <span>Zero manual setup</span>
            <span>⚡ Instant parse</span>
          </div>
        </div>

        {/* Feature 2 */}
        <div className="glass-card rounded-2xl p-6 border border-rose-500/20 hover:border-rose-500/50 transition-all group">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30 mb-4 group-hover:scale-110 transition-transform">
            <RotateCcw className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-white mb-2">
            80/20 Backlog Recovery Engine
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Overdue cards shrink and drain satisfyingly as you clear them. Use "Explain-Like-I'm-Behind" mode to restart overdue topics without intimidation.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-rose-400 font-semibold">
            <span>{backlog.length} Active Overdue Items</span>
            <span>{totalBacklogHours}h Load</span>
          </div>
        </div>

        {/* Feature 3 */}
        <div className="glass-card rounded-2xl p-6 border border-indigo-500/20 hover:border-indigo-500/50 transition-all group">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 mb-4 group-hover:scale-110 transition-transform">
            <Headphones className="h-6 w-6" />
          </div>
          <h3 className="font-display text-lg font-bold text-white mb-2">
            Circadian Flow & Ambient Studio
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Synthesizes 40Hz binaural beats, gentle rainfall, and lo-fi chords in real-time. Time-blocked calendar dynamically inserts cognitive deload breaks.
          </p>
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-indigo-400 font-semibold">
            <span>Built-in Web Audio Synth</span>
            <span>🌿 Anti-burnout</span>
          </div>
        </div>
      </div>

      {/* Bottom Live Pulse Bar */}
      <div className="mt-12 text-center">
        <p className="text-xs text-slate-500">
          Powered by Claude API & Next-Gen Academic Reasoning Engine • Real-time Local & Cloud Sync
        </p>
      </div>
    </div>
  );
};
