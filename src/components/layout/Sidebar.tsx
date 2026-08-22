import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  AlertOctagon,
  CalendarDays,
  Timer,
  Sparkles,
  Users,
  HeartPulse,
  ChevronRight,
  Video,
  Bell,
  Compass
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    backlog,
    courses,
    isFocusRunning,
    pendingVideos,
    smartAlarms,
    setIsHeroLandingView
  } = useStudySync();

  const overdueVideosCount = pendingVideos.filter(v => v.isOverdueBacklog && v.watchedPercent < 100).length;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Command Center',
      icon: LayoutDashboard,
      badge: null,
      desc: 'Overview & Today\'s Flow'
    },
    {
      id: 'syllabus',
      label: 'Syllabus Tracker',
      icon: BookOpen,
      badge: `${courses.length} Courses`,
      desc: 'Modules & Mastery'
    },
    {
      id: 'backlog',
      label: 'Backlog Recovery',
      icon: AlertOctagon,
      badge: backlog.length > 0 ? `${backlog.length} Overdue` : null,
      badgeVariant: 'urgent',
      desc: 'Impact Matrix & Sprints'
    },
    {
      id: 'planner',
      label: 'Smart Timetable',
      icon: CalendarDays,
      badge: 'Weekly Grid',
      desc: 'Autonomous Schedule'
    },
    {
      id: 'videos',
      label: 'Pending Videos',
      icon: Video,
      badge: overdueVideosCount > 0 ? `${overdueVideosCount} Overdue` : `${pendingVideos.length} Saved`,
      badgeVariant: overdueVideosCount > 0 ? 'urgent' : 'ai',
      desc: 'Lecture & YouTube Hub'
    },
    {
      id: 'alarms',
      label: 'Smart Alarms',
      icon: Bell,
      badge: `${smartAlarms.filter(a => a.active).length} Active`,
      badgeVariant: 'focus',
      desc: 'Circadian Reminders'
    },
    {
      id: 'focus',
      label: 'Focus Station',
      icon: Timer,
      badge: isFocusRunning ? 'ACTIVE' : null,
      badgeVariant: 'focus',
      desc: 'Pomodoro & Ambient Audio'
    },
    {
      id: 'flashcards',
      label: 'Active Recall Arena',
      icon: Sparkles,
      badge: 'AI Powered',
      badgeVariant: 'ai',
      desc: 'Spaced Repetition Decks'
    },
    {
      id: 'peer',
      label: 'Study Lounge',
      icon: Users,
      badge: 'Live Pods',
      badgeVariant: 'success',
      desc: 'Virtual Focus & Seniors'
    },
    {
      id: 'wellbeing',
      label: 'Wellbeing Radar',
      icon: HeartPulse,
      badge: null,
      desc: 'Cognitive Load Shield'
    },
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="sticky top-20 rounded-2xl border border-slate-800/60 bg-surface-900/60 backdrop-blur-xl p-3 shadow-xl space-y-3">
        <div className="px-3 py-1 flex items-center justify-between">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Navigation</p>
          <button
            onClick={() => setIsHeroLandingView(true)}
            className="text-[10px] font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            title="View Product Landing Showcase"
          >
            <Compass className="h-3 w-3" />
            <span>Showcase</span>
          </button>
        </div>

        <nav className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setIsHeroLandingView(false);
                  setActiveTab(item.id);
                }}
                className={`group relative flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/10 text-cyan-300 border border-cyan-500/30 shadow-glow-teal'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                      isActive
                        ? 'bg-cyan-500 text-surface-950 font-bold'
                        : 'bg-slate-800/80 text-slate-400 group-hover:text-slate-200 group-hover:bg-slate-700/60'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <span className={`block font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                      {item.label}
                    </span>
                    <span className="block text-[10px] text-slate-500 group-hover:text-slate-400">
                      {item.desc}
                    </span>
                  </div>
                </div>

                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      item.badgeVariant === 'urgent'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse'
                        : item.badgeVariant === 'focus'
                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                        : item.badgeVariant === 'ai'
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        : item.badgeVariant === 'success'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-1 rounded-r bg-cyan-400 shadow-glow-teal" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Backlog Recovery Action Box */}
        {backlog.length > 0 && (
          <div className="rounded-xl border border-rose-500/20 bg-gradient-to-br from-rose-950/30 to-amber-950/20 p-3">
            <div className="flex items-center gap-2 text-rose-300 font-semibold text-xs mb-1">
              <AlertOctagon className="h-4 w-4 text-rose-400" />
              <span>Backlog Detected</span>
            </div>
            <p className="text-[11px] text-slate-400 mb-2 leading-relaxed">
              {backlog.length} topic{backlog.length > 1 ? 's' : ''} lagging behind syllabus deadline.
            </p>
            <button
              onClick={() => {
                setIsHeroLandingView(false);
                setActiveTab('backlog');
              }}
              className="flex w-full items-center justify-center gap-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 py-1.5 text-xs font-semibold text-rose-200 transition-colors"
            >
              <span>Launch Triage Matrix</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
