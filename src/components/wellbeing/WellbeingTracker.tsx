import React, { useState } from 'react';
import {
  HeartPulse,
  Wind,
  Smile,
  Moon,
  Battery,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  Check,
  TrendingUp,
  RotateCcw,
  Zap
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { BreathModal } from './BreathModal';

export const WellbeingTracker: React.FC = () => {
  const { wellbeing, logWellbeing, logMoodCheckin, settings, triggerCelebration, rebalanceScheduleWithAi } = useStudySync();

  const [energy, setEnergy] = useState<number>(4);
  const [stress, setStress] = useState<number>(2);
  const [sleep, setSleep] = useState<number>(7.5);
  const [notes, setNotes] = useState<string>('');
  const [showBreathModal, setShowBreathModal] = useState<boolean>(false);
  const [justLogged, setJustLogged] = useState(false);

  const calculateBurnoutRisk = (e: number, s: number, sl: number) => {
    if (s >= 4 && (e <= 2 || sl < 6)) return 'High';
    if (s >= 3 || e <= 2 || sl < 6.5) return 'Moderate';
    return 'Low';
  };

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    const risk = calculateBurnoutRisk(energy, stress, sleep) as any;
    const load = stress >= 4 ? 'Heavy' : stress >= 3 ? 'Moderate' : 'Light';

    logWellbeing({
      date: new Date().toISOString().split('T')[0],
      energyLevel: energy,
      stressLevel: stress,
      sleepHours: sleep,
      cognitiveLoad: load as any,
      burnoutRisk: risk,
      notes: notes.trim(),
      weeklyReflectionSummary: 'You cleared 5 backlog topics this week, up from 2 last week! Consistent morning focus maintained momentum without cognitive crash.'
    });

    setJustLogged(true);
    triggerCelebration();
    setTimeout(() => setJustLogged(false), 3000);
  };

  const latest = wellbeing[0];
  const burnoutRiskCurrent = latest?.burnoutRisk || 'Low';

  const moodCheckinOptions = [
    { label: '🚀 Super Energized', energy: 5, stress: 1 },
    { label: '🎯 In The Zone', energy: 4, stress: 2 },
    { label: '🌿 Calm & Balanced', energy: 3, stress: 2 },
    { label: '🥱 Slightly Fatigued', energy: 2, stress: 3 },
    { label: '⚡ Overwhelmed', energy: 2, stress: 5 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/80 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <HeartPulse className="h-6 w-6 text-emerald-400" />
              <h1 className="font-display text-2xl font-extrabold text-white tracking-tight">
                Wellbeing & Burnout Radar
              </h1>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Tracks daily cognitive load, sleep quantity, and stress to prevent academic crash. AI will auto-adjust daily block intensity when burnout markers rise.
            </p>
          </div>

          <button
            onClick={() => setShowBreathModal(true)}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2.5 text-xs font-bold text-surface-950 shadow-glow-emerald hover:brightness-110 active:scale-95 transition-all"
          >
            <Wind className="h-4 w-4" />
            <span>2-Min Guided Box Breathing</span>
          </button>
        </div>

        {/* 1-Tap Quick Mood Selector Strip */}
        <div className="mt-5 pt-4 border-t border-slate-800/60">
          <p className="text-xs font-bold text-slate-300 mb-2.5">
            ⚡ 1-Tap Pre-Study Mood Check-In (Lightly shapes today's plan intensity):
          </p>
          <div className="flex flex-wrap gap-2">
            {moodCheckinOptions.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => {
                  logMoodCheckin(opt.energy, opt.stress);
                  setEnergy(opt.energy);
                  setStress(opt.stress);
                  triggerCelebration();
                }}
                className="rounded-xl border border-slate-700 bg-slate-900/80 hover:border-emerald-500/50 hover:bg-emerald-950/20 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:scale-105"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Burnout Risk Indicator Pill */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Burnout Guardrail</p>
              <p className={`text-base font-bold ${burnoutRiskCurrent === 'Low' ? 'text-emerald-400' : 'text-amber-400'}`}>
                {burnoutRiskCurrent} Risk
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
              <Battery className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Energy Level</p>
              <p className="text-base font-bold text-white">
                {latest?.energyLevel || energy} / 5
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
              <Moon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-medium">Sleep Rest Score</p>
              <p className="text-base font-bold text-white">
                {latest?.sleepHours || sleep} hrs
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Weekly Reflection Card (Positive Framing) */}
      <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 via-surface-900 to-cyan-950/30 p-5 relative overflow-hidden">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-glow-teal shrink-0">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">
                AI Weekly Reflection • Positive Momentum Summary
              </span>
              <h3 className="font-display text-sm font-bold text-white mt-0.5">
                "You cleared 5 backlog topics this week, up from 2 last week!"
              </h3>
            </div>
          </div>

          <span className="rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-bold shrink-0">
            +150% Velocity
          </span>
        </div>

        <p className="mt-3 text-xs text-slate-300 leading-relaxed">
          Your active recall retention in CS201 and Physics increased by 14%. When your energy dropped on Thursday, the AI deloading guardrail prevented schedule spillover, preserving your 14-day study streak.
        </p>
      </div>

      {/* Manual Check-in Form & Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Card */}
        <div className="lg:col-span-6 glass-card rounded-2xl p-6 border border-slate-800/80 space-y-4">
          <h3 className="font-display text-base font-bold text-white">
            Daily Wellbeing Log
          </h3>

          <form onSubmit={handleSaveLog} className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Energy Rating:</span>
                <span className="text-cyan-400 font-bold">{energy} / 5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={energy}
                onChange={e => setEnergy(parseInt(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Stress Level:</span>
                <span className="text-amber-400 font-bold">{stress} / 5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={stress}
                onChange={e => setStress(parseInt(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Sleep Duration:</span>
                <span className="text-indigo-400 font-bold">{sleep} hours</span>
              </div>
              <input
                type="range"
                min="4"
                max="12"
                step="0.5"
                value={sleep}
                onChange={e => setSleep(parseFloat(e.target.value))}
                className="w-full accent-indigo-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Daily Reflection Note (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="e.g. Great focus on induction problems, slight fatigue in afternoon..."
                className="w-full rounded-xl border border-slate-700 bg-slate-850 p-2.5 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 py-2.5 text-xs font-bold text-surface-950 shadow-glow-emerald hover:brightness-110 active:scale-95 transition-all"
            >
              {justLogged ? <Check className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
              <span>{justLogged ? 'Saved Log & Recalculated!' : 'Save Daily Check-in'}</span>
            </button>
          </form>
        </div>

        {/* History Log Stream */}
        <div className="lg:col-span-6 glass-card rounded-2xl p-6 border border-slate-800/80 space-y-4">
          <h3 className="font-display text-base font-bold text-white">
            Recent Wellbeing History
          </h3>

          <div className="space-y-3">
            {wellbeing.map(item => (
              <div key={item.id} className="rounded-xl bg-slate-900/60 p-3.5 border border-slate-800/60 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white font-mono">{item.date}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    item.burnoutRisk === 'Low' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-300'
                  }`}>
                    {item.burnoutRisk} Risk
                  </span>
                </div>
                <div className="flex items-center gap-4 text-[11px] text-slate-400">
                  <span>⚡ Energy: {item.energyLevel}/5</span>
                  <span>🌊 Stress: {item.stressLevel}/5</span>
                  <span>🌙 Sleep: {item.sleepHours}h</span>
                </div>
                {item.notes && (
                  <p className="text-xs text-slate-300 italic pt-1">
                    "{item.notes}"
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Guided Breathing Modal */}
      {showBreathModal && <BreathModal onClose={() => setShowBreathModal(false)} />}

    </div>
  );
};
