import React, { useState, useEffect } from 'react';
import {
  HeartPulse,
  AlertTriangle,
  Target,
  Flame,
  ArrowUpRight,
  TrendingUp,
  Award,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';

export const VitalsOverview: React.FC = () => {
  const {
    academicHealthScore,
    totalBacklogHours,
    backlog,
    todayFocusMinutes,
    settings,
    studyStreakDays,
    completedPomodorosToday,
    schedule,
    setActiveTab,
    examReadinessScore,
    courses
  } = useStudySync();

  const [animatedHealth, setAnimatedHealth] = useState(0);
  const [animatedBacklog, setAnimatedBacklog] = useState(0);
  const [animatedStreak, setAnimatedStreak] = useState(0);
  const [animatedReadiness, setAnimatedReadiness] = useState(0);

  // Animated number count-up on load
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedHealth(academicHealthScore);
      setAnimatedBacklog(totalBacklogHours);
      setAnimatedStreak(studyStreakDays);
      setAnimatedReadiness(examReadinessScore);
    }, 100);
    return () => clearTimeout(timer);
  }, [academicHealthScore, totalBacklogHours, studyStreakDays, examReadinessScore]);

  const targetMinutes = (settings.dailyTargetHours || 5) * 60;
  const focusPercent = Math.min(100, Math.round((todayFocusMinutes / targetMinutes) * 100));

  const completedTasks = schedule.filter(s => s.completed).length;
  const totalTasks = schedule.length;
  const planPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const totalTopics = courses.flatMap(c => c.topics).length;
  const masteredTopics = courses.flatMap(c => c.topics).filter(t => t.status === 'mastered').length;
  const backlogClearedPercent = totalTopics > 0 ? Math.round((masteredTopics / totalTopics) * 100) : 75;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 animate-in fade-in">
      
      {/* 1. Academic Health Score & Circular Ring */}
      <div className="glass-card rounded-2xl p-5 relative overflow-hidden group">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Academic Health</span>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <HeartPulse className="h-4 w-4" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-3xl font-extrabold text-white tracking-tight">
                {animatedHealth}
              </span>
              <span className="text-xs font-medium text-slate-400">/ 100</span>
            </div>
            <p className="mt-1 text-[11px] text-emerald-400 font-semibold flex items-center">
              <TrendingUp className="h-3 w-3 mr-0.5" /> Optimal Pacing
            </p>
          </div>

          {/* SVG Circular Progress Ring */}
          <div className="relative flex items-center justify-center h-14 w-14 shrink-0">
            <svg className="h-14 w-14 transform -rotate-90">
              <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
              <circle
                cx="28"
                cy="28"
                r="22"
                stroke="#10B981"
                strokeWidth="4"
                strokeDasharray={138}
                strokeDashoffset={138 - (138 * academicHealthScore) / 100}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <span className="absolute font-mono text-[10px] font-bold text-emerald-300">
              {academicHealthScore}%
            </span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>{courses.length} Enrolled Courses</span>
          <span className="text-slate-500">Auto-Calculated</span>
        </div>
      </div>

      {/* 2. Backlog Load & Recovery Ring */}
      <div 
        onClick={() => setActiveTab('backlog')}
        className="glass-card rounded-2xl p-5 relative overflow-hidden group cursor-pointer hover:border-rose-500/40 transition-all"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Backlog Cleared</span>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <AlertTriangle className="h-4 w-4" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-3xl font-extrabold text-white tracking-tight">
                {animatedBacklog}h
              </span>
              <span className="text-xs font-medium text-rose-300">lagging</span>
            </div>
            <p className="mt-1 text-[11px] text-rose-400 font-semibold flex items-center">
              {backlog.length} Overdue Topics
            </p>
          </div>

          {/* SVG Circular Progress Ring */}
          <div className="relative flex items-center justify-center h-14 w-14 shrink-0">
            <svg className="h-14 w-14 transform -rotate-90">
              <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
              <circle
                cx="28"
                cy="28"
                r="22"
                stroke="#F43F5E"
                strokeWidth="4"
                strokeDasharray={138}
                strokeDashoffset={138 - (138 * backlogClearedPercent) / 100}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <span className="absolute font-mono text-[10px] font-bold text-rose-300">
              {backlogClearedPercent}%
            </span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>Triage Matrix</span>
          <span className="text-rose-400 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center">
            Recover <ArrowUpRight className="h-3 w-3 ml-0.5" />
          </span>
        </div>
      </div>

      {/* 3. Today's Plan Completion */}
      <div 
        onClick={() => setActiveTab('planner')}
        className="glass-card rounded-2xl p-5 relative overflow-hidden group cursor-pointer hover:border-cyan-500/40 transition-all"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Today's Timetable</span>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Target className="h-4 w-4" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-3xl font-extrabold text-white tracking-tight">
                {completedTasks} / {totalTasks}
              </span>
              <span className="text-xs font-medium text-slate-400">done</span>
            </div>
            <p className="mt-1 text-[11px] text-cyan-400 font-semibold">
              {focusPercent}% Daily Focus Goal
            </p>
          </div>

          {/* SVG Circular Progress Ring */}
          <div className="relative flex items-center justify-center h-14 w-14 shrink-0">
            <svg className="h-14 w-14 transform -rotate-90">
              <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
              <circle
                cx="28"
                cy="28"
                r="22"
                stroke="#06B6D4"
                strokeWidth="4"
                strokeDasharray={138}
                strokeDashoffset={138 - (138 * planPercent) / 100}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <span className="absolute font-mono text-[10px] font-bold text-cyan-300">
              {planPercent}%
            </span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>{Math.round((todayFocusMinutes / 60) * 10) / 10}h / {settings.dailyTargetHours}h target</span>
          <span className="text-cyan-300 font-medium">Timeline</span>
        </div>
      </div>

      {/* 4. Exam Readiness Score & Study Streak */}
      <div 
        onClick={() => setActiveTab('focus')}
        className="glass-card rounded-2xl p-5 relative overflow-hidden group cursor-pointer hover:border-amber-500/40 transition-all"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Exam Readiness</span>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Flame className="h-4 w-4" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-3xl font-extrabold text-white tracking-tight">
                {animatedReadiness}%
              </span>
              <span className="text-xs font-medium text-amber-300">ready</span>
            </div>
            <p className="mt-1 text-[11px] text-amber-400 font-semibold flex items-center gap-1">
              <Flame className="h-3 w-3" /> {studyStreakDays}-Day Active Streak
            </p>
          </div>

          {/* SVG Circular Progress Ring */}
          <div className="relative flex items-center justify-center h-14 w-14 shrink-0">
            <svg className="h-14 w-14 transform -rotate-90">
              <circle cx="28" cy="28" r="22" stroke="#1e293b" strokeWidth="4" fill="transparent" />
              <circle
                cx="28"
                cy="28"
                r="22"
                stroke="#F59E0B"
                strokeWidth="4"
                strokeDasharray={138}
                strokeDashoffset={138 - (138 * examReadinessScore) / 100}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <span className="absolute font-mono text-[10px] font-bold text-amber-300">
              {examReadinessScore}%
            </span>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span>{completedPomodorosToday} Pomodoros Logged</span>
          <span className="text-amber-300 font-semibold">Pod Top 5%</span>
        </div>
      </div>

    </div>
  );
};
