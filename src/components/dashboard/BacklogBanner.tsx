import React from 'react';
import { AlertOctagon, Sparkles, ArrowRight, Clock, Zap } from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';

export const BacklogBanner: React.FC = () => {
  const { backlog, totalBacklogHours, rebalanceScheduleWithAi, setActiveTab } = useStudySync();

  if (backlog.length === 0) return null;

  const topUrgent = backlog[0];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-rose-500/30 bg-gradient-to-r from-rose-950/40 via-slate-900/80 to-amber-950/30 p-4 sm:p-5 backdrop-blur-xl shadow-2xl">
      {/* Background glowing flare */}
      <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-rose-500/20 blur-3xl pointer-events-none" />
      <div className="absolute right-0 bottom-0 h-32 w-32 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left info */}
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-amber-600 text-white shadow-glow-coral">
            <AlertOctagon className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-bold text-white">
                Backlog Alert: {totalBacklogHours} Hours Lagging
              </h3>
              <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300 border border-rose-500/30">
                HIGH PRIORITY
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-300 leading-relaxed max-w-2xl">
              Top critical item: <strong className="text-white font-semibold">"{topUrgent.title}"</strong> ({topUrgent.courseCode}) is {topUrgent.daysOverdue} days overdue. AI recommends a condensed 45-min active recall sprint to prevent cumulative compounding.
            </p>
          </div>
        </div>

        {/* Right Action buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={rebalanceScheduleWithAi}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
          >
            <Zap className="h-4 w-4" />
            <span>AI Rebalance Today</span>
          </button>

          <button
            onClick={() => setActiveTab('backlog')}
            className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700/80 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors"
          >
            <span>Triage Matrix</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
