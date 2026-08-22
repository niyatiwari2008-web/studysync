import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Play,
  Sparkles,
  Plus,
  Trash2,
  Clock,
  BookOpen,
  Zap,
  Tag,
  Share2,
  Video,
  AlertTriangle,
  Smile,
  Check
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { ScheduleItem } from '../../types';
import { QuickAddBar } from '../ai/QuickAddBar';

interface DailyScheduleProps {
  onOpenNewTaskModal?: () => void;
}

export const DailySchedule: React.FC<DailyScheduleProps> = ({ onOpenNewTaskModal }) => {
  const {
    schedule,
    toggleScheduleItemComplete,
    deleteScheduleItem,
    rebalanceScheduleWithAi,
    startFocusTimer,
    setActiveTab,
    courses,
    backlog,
    pendingVideos,
    exportPlanToWhatsApp,
    wellbeing,
    logMoodCheckin,
    triggerCelebration
  } = useStudySync();

  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const filteredSchedule = schedule.filter(item => {
    if (filter === 'pending') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  const getCourseColor = (courseId?: string) => {
    const course = courses.find(c => c.id === courseId || c.code === courseId);
    return course?.color || '#06B6D4';
  };

  const getTaskTypeBadge = (type: ScheduleItem['type']) => {
    switch (type) {
      case 'problem_set':
        return { label: 'Problem Set', bg: 'bg-purple-500/15 text-purple-300 border-purple-500/30' };
      case 'active_recall':
        return { label: 'Active Recall', bg: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30' };
      case 'revision':
        return { label: 'Backlog Revision', bg: 'bg-rose-500/15 text-rose-300 border-rose-500/30' };
      case 'lecture':
        return { label: 'Lecture', bg: 'bg-blue-500/15 text-blue-300 border-blue-500/30' };
      case 'video_block':
        return { label: '🎥 Video Concept', bg: 'bg-purple-500/15 text-purple-300 border-purple-500/30' };
      default:
        return { label: 'Study Block', bg: 'bg-slate-700 text-slate-300 border-slate-600' };
    }
  };

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  const overdueVideosCount = pendingVideos.filter(v => v.isOverdueBacklog && v.watchedPercent < 100).length;

  return (
    <div className="space-y-4">
      {/* Daily Digest Summary Card */}
      <div className="glass-card rounded-2xl p-5 border border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 via-slate-900/90 to-indigo-950/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-bold">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-white">Daily Academic Digest</h3>
              <p className="text-[11px] text-slate-400">{todayFormatted} • Autonomous Plan</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportPlanToWhatsApp}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-950/30 hover:bg-emerald-900/40 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 transition-colors"
            >
              <Share2 className="h-3 w-3" />
              <span>Share WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Quick Vitals Metrics Grid */}
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60">
            <span className="text-[10px] text-slate-400 block">Today's Blocks</span>
            <span className="font-bold text-white font-mono text-sm">
              {schedule.filter(s => s.completed).length} / {schedule.length} Done
            </span>
          </div>

          <div 
            onClick={() => setActiveTab('videos')}
            className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 cursor-pointer hover:border-purple-500/40 transition-colors"
          >
            <span className="text-[10px] text-slate-400 block">Pending Videos</span>
            <span className="font-bold text-purple-300 font-mono text-sm">
              {overdueVideosCount} Overdue ({pendingVideos.length} Total)
            </span>
          </div>

          <div 
            onClick={() => setActiveTab('backlog')}
            className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 cursor-pointer hover:border-rose-500/40 transition-colors"
          >
            <span className="text-[10px] text-slate-400 block">Backlog Count</span>
            <span className="font-bold text-rose-400 font-mono text-sm">
              {backlog.length} Topics Lagging
            </span>
          </div>

          <div 
            onClick={() => setActiveTab('syllabus')}
            className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800/60 cursor-pointer hover:border-cyan-500/40 transition-colors"
          >
            <span className="text-[10px] text-slate-400 block">Upcoming Exam</span>
            <span className="font-bold text-amber-300 font-mono text-sm">
              PHYS150 (10d)
            </span>
          </div>
        </div>

        {/* 1-Tap Mood Selector inside Digest */}
        <div className="mt-3 pt-2.5 border-t border-slate-800/60 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
            <Smile className="h-3.5 w-3.5 text-cyan-400" />
            Quick Energy Check:
          </span>
          <div className="flex gap-1.5">
            {[
              { label: '🚀 High', energy: 5, stress: 1 },
              { label: '🌿 Normal', energy: 3, stress: 2 },
              { label: '🥱 Tired', energy: 2, stress: 4 }
            ].map((m, idx) => (
              <button
                key={idx}
                onClick={() => {
                  logMoodCheckin(m.energy, m.stress);
                  triggerCelebration();
                }}
                className="rounded-lg bg-slate-800/80 hover:bg-cyan-950 px-2 py-0.5 text-[10px] font-semibold text-slate-300 hover:text-cyan-300 border border-slate-700 transition-colors"
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Add Bar */}
      <QuickAddBar />

      {/* Schedule Items List Card */}
      <div className="glass-card rounded-2xl p-5 border border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800/60">
          <div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-cyan-400" />
              <h2 className="font-display text-lg font-bold text-white">Time-Blocked Tasks</h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Circadian Time Blocks with Spaced Deload Breaks</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-lg bg-slate-900/80 p-1 border border-slate-800 text-xs">
              {(['all', 'pending', 'completed'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-2.5 py-1 rounded-md font-medium capitalize transition-colors ${
                    filter === f ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <button
              onClick={rebalanceScheduleWithAi}
              className="flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-950/40 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-900/50 transition-colors shadow-glow-teal"
              title="Auto-rebalance blocks"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI Rebalance</span>
            </button>

            {onOpenNewTaskModal && (
              <button
                onClick={onOpenNewTaskModal}
                className="flex items-center gap-1 rounded-lg bg-cyan-500 hover:bg-cyan-400 px-3 py-1.5 text-xs font-bold text-surface-950 shadow-glow-teal transition-all"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add</span>
              </button>
            )}
          </div>
        </div>

        {/* Items Stream */}
        <div className="mt-4 space-y-2.5">
          {filteredSchedule.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              No tasks found for this filter view.
            </div>
          ) : (
            filteredSchedule.map(item => {
              const courseColor = getCourseColor(item.courseId);
              const badge = getTaskTypeBadge(item.type);

              return (
                <div
                  key={item.id}
                  className={`group relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3.5 transition-all ${
                    item.completed
                      ? 'border-slate-800/40 bg-slate-900/20 opacity-60'
                      : item.aiGenerated
                      ? 'border-cyan-500/30 bg-slate-900/60 hover:border-cyan-500/50 shadow-sm'
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleScheduleItemComplete(item.id)}
                      className="mt-0.5 text-slate-500 hover:text-cyan-400 transition-colors"
                    >
                      {item.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 fill-emerald-400/20" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </button>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="flex items-center gap-1 font-mono text-[11px] font-bold text-slate-300">
                          <Clock className="h-3 w-3 text-cyan-400" />
                          {item.startTime} - {item.endTime}
                        </span>

                        <span className={`rounded-full px-2 py-0.2 text-[10px] font-bold border ${badge.bg}`}>
                          {badge.label}
                        </span>

                        {item.courseId && (
                          <span
                            className="rounded px-1.5 py-0.2 text-[10px] font-mono font-bold"
                            style={{ backgroundColor: `${courseColor}20`, color: courseColor }}
                          >
                            {item.courseId}
                          </span>
                        )}
                      </div>

                      <h4 className={`text-xs font-semibold ${item.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                        {item.title}
                      </h4>

                      {item.aiReasoning && (
                        <p className="mt-0.5 text-[10px] text-cyan-400/90 italic">
                          ✨ AI: {item.aiReasoning}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {!item.completed && (
                      <button
                        onClick={() => {
                          startFocusTimer(item.title, item.durationMinutes);
                          setActiveTab('focus');
                        }}
                        className="flex items-center gap-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 px-2.5 py-1 text-[11px] font-bold text-cyan-300 transition-colors"
                      >
                        <Play className="h-3 w-3 fill-cyan-300" />
                        <span>Start Flow</span>
                      </button>
                    )}

                    <button
                      onClick={() => deleteScheduleItem(item.id)}
                      className="p-1 text-slate-500 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
