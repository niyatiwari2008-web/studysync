import React, { useState } from 'react';
import {
  Users,
  Sparkles,
  Flame,
  Clock,
  Heart,
  MessageCircle,
  Radio,
  Award,
  BookOpen,
  Share2,
  ThumbsUp,
  AlertTriangle,
  GraduationCap,
  Plus
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';

export const StudyLounge: React.FC = () => {
  const {
    peerPods,
    activePodId,
    setActivePodId,
    cheerPeer,
    seniorAdvices,
    likeSeniorAdvice,
    classBacklogStats,
    openExplainBehind,
    triggerCelebration
  } = useStudySync();

  const [cheeredMembers, setCheeredMembers] = useState<Record<string, boolean>>({});
  const [activeTabSub, setActiveTabSub] = useState<'pods' | 'seniors' | 'class_backlog'>('pods');

  const currentPod = peerPods.find(p => p.id === activePodId) || peerPods[0];

  const handleCheer = (memberId: string) => {
    setCheeredMembers(prev => ({ ...prev, [memberId]: true }));
    cheerPeer(memberId);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/80 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Users className="h-6 w-6 text-emerald-400" />
              <h1 className="font-display text-2xl font-extrabold text-white tracking-tight">
                Peer Study Lounge & Support Layer
              </h1>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Accountability pods with anonymized peer backlog progress, Ask-a-Senior tips from alumni, and shared class backlog visibility.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-emerald-400">
              {currentPod.activeNow} Peers Focusing Now
            </span>
          </div>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="mt-5 flex gap-2 pt-4 border-t border-slate-800/60 overflow-x-auto">
          <button
            onClick={() => setActiveTabSub('pods')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeTabSub === 'pods'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-glow-emerald'
                : 'text-slate-400 hover:text-white border border-transparent'
            }`}
          >
            👥 Accountability Pods ({peerPods.length})
          </button>

          <button
            onClick={() => setActiveTabSub('seniors')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeTabSub === 'seniors'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-glow-teal'
                : 'text-slate-400 hover:text-white border border-transparent'
            }`}
          >
            🎓 Ask-a-Senior Wisdom Hub ({seniorAdvices.length})
          </button>

          <button
            onClick={() => setActiveTabSub('class_backlog')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
              activeTabSub === 'class_backlog'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-slate-400 hover:text-white border border-transparent'
            }`}
          >
            📊 Shared Class Backlog View (Normalizer)
          </button>
        </div>
      </div>

      {/* Tab 1: Accountability Pods */}
      {activeTabSub === 'pods' && (
        <div className="space-y-5">
          {/* Pod Selector Chips */}
          <div className="flex gap-3 overflow-x-auto">
            {peerPods.map(pod => {
              const isActive = pod.id === activePodId;

              return (
                <button
                  key={pod.id}
                  onClick={() => setActivePodId(pod.id)}
                  className={`flex-1 min-w-[220px] rounded-xl p-3.5 border text-left transition-all ${
                    isActive
                      ? 'border-emerald-500/50 bg-emerald-950/30 shadow-glow-emerald'
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-white">{pod.name}</span>
                    <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      {pod.activeNow} live
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{pod.tagline}</p>
                </button>
              );
            })}
          </div>

          {/* Active Desks Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentPod.members.map(member => {
              const isCheered = cheeredMembers[member.id];

              return (
                <div
                  key={member.id}
                  className="glass-card rounded-2xl p-4 border border-slate-800/80 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="h-9 w-9 rounded-full object-cover border border-slate-700"
                        />
                        <div>
                          <p className="text-xs font-bold text-white">{member.name}</p>
                          <span className="text-[10px] font-mono text-cyan-400">{member.currentSubject}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] font-bold text-amber-400">
                        <Flame className="h-3.5 w-3.5 fill-amber-400/30" />
                        <span>{member.streakDays}d</span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-slate-900/80 p-2.5 border border-slate-800/60 mb-3 text-xs">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">
                        Current Deep Sprint:
                      </span>
                      <p className="text-slate-200 font-medium truncate">{member.currentTask}</p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
                      <span>⏱️ {member.sessionMinutes}m focused this block</span>
                      <span>{member.backlogClearedCount || 6} backlog cleared</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCheer(member.id)}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-bold transition-all ${
                      isCheered
                        ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-300'
                        : 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    <Heart className={`h-3.5 w-3.5 ${isCheered ? 'fill-emerald-400 text-emerald-400' : ''}`} />
                    <span>{isCheered ? 'Cheered! 🎉' : 'Send Silent Cheer'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Ask-a-Senior Wisdom Hub */}
      {activeTabSub === 'seniors' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4">
            <h3 className="text-xs font-bold text-cyan-300 mb-1 flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-cyan-400" />
              <span>Direct Wisdom from Top Alumni & TAs Who Aced These Courses</span>
            </h3>
            <p className="text-xs text-slate-400">
              Exam patterns, common homework traps, and high-yield study shortcuts shared by seniors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {seniorAdvices.map(sa => (
              <div key={sa.id} className="glass-card rounded-2xl p-5 border border-slate-800/80 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-md bg-cyan-500/20 text-cyan-300 px-2 py-0.5 text-[10px] font-mono font-bold">
                      {sa.courseCode} • {sa.topicTitle}
                    </span>
                    <p className="text-xs font-bold text-white mt-1">
                      {sa.seniorName} ({sa.batchYear}) — Grade: <strong className="text-emerald-400">{sa.seniorGrade}</strong>
                    </p>
                  </div>

                  <button
                    onClick={() => likeSeniorAdvice(sa.id)}
                    className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                      sa.isLiked ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <ThumbsUp className="h-3 w-3" />
                    <span>{sa.likes}</span>
                  </button>
                </div>

                <p className="text-xs text-slate-200 leading-relaxed italic">
                  "{sa.adviceText}"
                </p>

                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-2.5 text-xs text-cyan-300">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Key Exam Takeaway:</span>
                  {sa.keyTakeaway}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Shared Class Backlog View (Normalizer) */}
      {activeTabSub === 'class_backlog' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
            <h3 className="text-xs font-bold text-rose-300 mb-1 flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4 text-rose-400" />
              <span>You Are Not Alone — Classwide Cohort Backlog Stats</span>
            </h3>
            <p className="text-xs text-slate-400">
              Academic struggle is often structural, not personal willpower. See what percentage of your classmates are navigating the exact same backlog topic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {classBacklogStats.map(stat => (
              <div key={stat.topicId} className="glass-card rounded-2xl p-5 border border-slate-800/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-mono text-slate-300 font-bold">
                    {stat.courseCode}
                  </span>
                  <span className="rounded-full bg-rose-500/20 text-rose-300 px-2.5 py-0.5 text-xs font-extrabold border border-rose-500/30">
                    {stat.percentClassBehind}% of class behind
                  </span>
                </div>

                <h4 className="font-display text-sm font-bold text-white">
                  {stat.topicTitle}
                </h4>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>Class Overdue Density</span>
                    <span className="text-rose-400 font-bold">{stat.percentClassBehind}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-rose-500 to-amber-500 rounded-full"
                      style={{ width: `${stat.percentClassBehind}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs text-slate-400">
                  <span>Avg catch-up time: {stat.averageCatchupHours}h</span>
                  <button
                    onClick={() => openExplainBehind(stat.topicTitle, stat.courseCode, 5)}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold"
                  >
                    Explain Topic & Catch Up →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
