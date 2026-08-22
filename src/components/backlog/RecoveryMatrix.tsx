import React, { useState } from 'react';
import {
  AlertOctagon,
  Zap,
  Clock,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Sliders,
  Calendar,
  Layers,
  ArrowRight,
  HelpCircle,
  Lightbulb,
  Flame,
  ShieldCheck,
  Check
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { BacklogItem } from '../../types';
import { AiPlannerEngine } from '../../services/aiPlannerEngine';

export const RecoveryMatrix: React.FC = () => {
  const {
    backlog,
    resolveBacklogItem,
    totalBacklogHours,
    courses,
    rebalanceScheduleWithAi,
    triggerCelebration,
    setActiveTab,
    openExplainBehind,
    openQuizForTopic,
    examReadinessScore
  } = useStudySync();

  const [dailyExtraHours, setDailyExtraHours] = useState<number>(1.5);
  const [sortBy, setSortBy] = useState<'urgency' | 'impact' | 'effort'>('urgency');
  const [clearingId, setClearingId] = useState<string | null>(null);

  // Compute sprint roadmap
  const sprintRoadmap = AiPlannerEngine.generateRecoverySprint(backlog, dailyExtraHours);

  // Sort backlog items
  const sortedBacklog = [...backlog].sort((a, b) => {
    if (sortBy === 'urgency') {
      return (a.daysToExam || 99) - (b.daysToExam || 99);
    } else if (sortBy === 'impact') {
      return b.impactScore - a.impactScore;
    } else {
      return a.effortScore - b.effortScore;
    }
  });

  const handleResolve = (id: string) => {
    setClearingId(id);
    setTimeout(() => {
      resolveBacklogItem(id);
      setClearingId(null);
    }, 450);
  };

  const handleApplySprintToSchedule = () => {
    rebalanceScheduleWithAi();
    setActiveTab('planner');
  };

  const burnoutRisk = dailyExtraHours > 3 ? 'High Risk' : dailyExtraHours > 2 ? 'Moderate' : 'Low & Sustainable';

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/80 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <AlertOctagon className="h-6 w-6 text-rose-400" />
              <h1 className="font-display text-2xl font-extrabold text-white tracking-tight">
                Backlog Recovery & Triage Matrix
              </h1>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Don't panic and attempt to re-read everything. Use the AI Impact vs. Effort quadrant to prioritize quick exam wins and condensed active recall sprints.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-rose-500/30 bg-rose-950/30 px-4 py-2 text-right">
              <span className="text-[10px] uppercase font-bold text-rose-400">Total Backlog</span>
              <p className="text-xl font-extrabold text-white">{totalBacklogHours} hrs</p>
            </div>
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/30 px-4 py-2 text-right">
              <span className="text-[10px] uppercase font-bold text-cyan-300">Recovery ETA</span>
              <p className="text-xl font-extrabold text-cyan-300">~{sprintRoadmap.daysRequired} Days</p>
            </div>
          </div>
        </div>

        {/* Triage Extra Hours Slider */}
        <div className="mt-6 pt-5 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="w-full md:w-2/3 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Sliders className="h-4 w-4 text-cyan-400" />
                <span>Daily Extra Recovery Hours I Can Commit:</span>
              </span>
              <span className="font-bold text-cyan-400 text-sm bg-cyan-950/60 px-2.5 py-0.5 rounded-lg border border-cyan-500/30">
                {dailyExtraHours} hrs / day
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="4.0"
              step="0.5"
              value={dailyExtraHours}
              onChange={e => setDailyExtraHours(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-mono">
              <span>0.5h (Gentle)</span>
              <span>1.5h (Optimal Balance)</span>
              <span>3.0h+ (Sprint)</span>
            </div>
          </div>

          <div className="w-full md:w-1/3 flex flex-col items-end gap-1.5">
            <div className="text-right">
              <span className="text-[11px] text-slate-400">Burnout Guardrail:</span>
              <span className={`ml-2 text-xs font-bold ${dailyExtraHours > 2.5 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {burnoutRisk}
              </span>
            </div>
            <button
              onClick={handleApplySprintToSchedule}
              className="w-full md:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 px-5 py-2 text-xs font-bold text-surface-950 shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
            >
              <Zap className="h-4 w-4 fill-surface-950" />
              <span>Generate Catch-up Plan</span>
            </button>
          </div>
        </div>
      </div>

      {/* Exam Readiness Score per Subject */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {courses.map(course => {
          const courseBacklog = backlog.filter(b => b.courseCode === course.code);
          const score = Math.max(50, 100 - (courseBacklog.length * 15));

          return (
            <div key={course.id} className="glass-card rounded-2xl p-4 border border-slate-800/80">
              <div className="flex items-center justify-between mb-2">
                <span
                  className="rounded-md px-2 py-0.5 text-[10px] font-mono font-bold"
                  style={{ backgroundColor: `${course.color}20`, color: course.color }}
                >
                  {course.code}
                </span>
                <span className="text-xs font-bold text-slate-300">
                  Readiness: <strong className={score > 80 ? 'text-emerald-400' : 'text-amber-400'}>{score}%</strong>
                </span>
              </div>
              <p className="text-xs font-semibold text-white truncate mb-2">{course.name}</p>
              
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden mb-2">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${score}%`,
                    backgroundColor: score > 80 ? '#10B981' : score > 65 ? '#F59E0B' : '#F43F5E'
                  }}
                />
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>{courseBacklog.length === 0 ? 'No Backlog 🎉' : `${courseBacklog.length} overdue topics`}</span>
                <span>Exam: {course.examDate ? `${Math.max(1, Math.floor((new Date(course.examDate).getTime() - new Date().getTime()) / 86400000))}d away` : 'TBD'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sorting & Filter Header */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <span>Sort Backlog By:</span>
          <button
            onClick={() => setSortBy('urgency')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
              sortBy === 'urgency' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            🔥 Exam Proximity & Urgency
          </button>
          <button
            onClick={() => setSortBy('impact')}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
              sortBy === 'impact' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            🎯 Syllabus Impact (High-Yield)
          </button>
        </div>

        <span className="text-xs text-slate-500 hidden sm:inline">
          {backlog.length} overdue topics to recover
        </span>
      </div>

      {/* Empty State */}
      {backlog.length === 0 && (
        <div className="glass-card rounded-3xl p-12 text-center border border-emerald-500/30 space-y-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mx-auto">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="font-display text-xl font-bold text-white">
            Zero Backlog — You're 100% on Pace! 🎉
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            All your syllabus modules are mastered and on track. Take a well-deserved break or test retention with active recall decks.
          </p>
        </div>
      )}

      {/* Backlog Items List with Draining Shrink Animation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedBacklog.map(item => {
          const isBeingCleared = clearingId === item.id;

          return (
            <div
              key={item.id}
              className={`glass-card rounded-2xl p-5 border transition-all duration-500 flex flex-col justify-between ${
                isBeingCleared
                  ? 'scale-75 opacity-0 -translate-y-4 pointer-events-none'
                  : 'border-rose-500/20 hover:border-rose-500/50 hover:shadow-glow-teal'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <span
                    className="rounded-md px-2 py-0.5 text-[10px] font-mono font-bold"
                    style={{ backgroundColor: `${item.courseColor}20`, color: item.courseColor }}
                  >
                    {item.courseCode}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {item.isHighYield && (
                      <span className="rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 text-[9px] font-bold">
                        ⭐ HIGH-YIELD
                      </span>
                    )}
                    <span className="rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2 py-0.5 text-[10px] font-bold">
                      {item.daysOverdue}d Overdue
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-sm font-bold text-white mb-2 leading-snug">
                  {item.title}
                </h3>

                <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                  <span>⏱️ Full: <strong>{item.estimatedHours}h</strong></span>
                  <span>⚡ 80/20 Condensed: <strong className="text-cyan-300">{item.condensedHours || 1.5}h</strong></span>
                </div>

                {item.condensedAlternative && (
                  <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-2.5 text-xs text-slate-300 mb-3">
                    <span className="text-cyan-400 font-bold block text-[10px] uppercase mb-0.5">
                      80/20 Catch-up Strategy:
                    </span>
                    {item.condensedAlternative}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2 mt-2">
                <button
                  onClick={() => openExplainBehind(item.title, item.courseCode, item.daysOverdue)}
                  className="flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  title="2-minute friendly explanation so restarting doesn't feel scary"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>Explain Topic</span>
                </button>

                <button
                  onClick={() => handleResolve(item.id)}
                  className="flex items-center gap-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 px-3 py-1.5 text-xs font-bold text-emerald-300 transition-all active:scale-95"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Mark Cleared</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
