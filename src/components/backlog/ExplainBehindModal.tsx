import React, { useState, useEffect } from 'react';
import {
  Lightbulb,
  X,
  Sparkles,
  Play,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Flame,
  Loader2,
  Clock,
  BookOpen
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { AiPlannerEngine } from '../../services/aiPlannerEngine';

export const ExplainBehindModal: React.FC = () => {
  const {
    isExplainBehindOpen,
    explainBehindTopic,
    closeExplainBehind,
    settings,
    startFocusTimer,
    setActiveTab
  } = useStudySync();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{
    headline: string;
    quickIntuition: string;
    theThreeBigIdeas: string[];
    whatYouCanSkipForNow: string;
    firstStepToStart: string;
  } | null>(null);

  useEffect(() => {
    if (isExplainBehindOpen && explainBehindTopic) {
      setLoading(true);
      AiPlannerEngine.generateExplainBehind(
        explainBehindTopic.title,
        explainBehindTopic.courseCode,
        explainBehindTopic.daysOverdue,
        settings.anthropicApiKey
      ).then(res => {
        setData(res);
        setLoading(false);
      });
    }
  }, [isExplainBehindOpen, explainBehindTopic, settings.anthropicApiKey]);

  if (!isExplainBehindOpen || !explainBehindTopic) return null;

  const handleStartSprint = () => {
    closeExplainBehind();
    startFocusTimer(`⚡ 25m Sprint: ${explainBehindTopic.title}`, 25);
    setActiveTab('focus');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl border border-cyan-500/40 bg-surface-900 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-surface-950/80">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500 to-amber-500 text-white shadow-glow-teal">
              <Lightbulb className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-white">
                  Explain-Like-I'm-Behind Mode
                </h3>
                <span className="rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2 py-0.5 text-[10px] font-bold">
                  {explainBehindTopic.daysOverdue} Days Overdue
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {explainBehindTopic.courseCode}: {explainBehindTopic.title}
              </p>
            </div>
          </div>

          <button
            onClick={closeExplainBehind}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {loading || !data ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <Loader2 className="h-8 w-8 text-cyan-400 animate-spin" />
              <p className="text-xs font-medium text-slate-300">
                Crafting a zero-anxiety 2-minute catch-up briefing...
              </p>
            </div>
          ) : (
            <div className="space-y-5 animate-in fade-in">
              {/* Reassurance Banner */}
              <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-4 flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-cyan-300 mb-1">Take a breath — you're closer than you think:</h4>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {data.headline}
                  </p>
                </div>
              </div>

              {/* 2-Minute Intuition */}
              <div className="rounded-2xl border border-slate-800 bg-slate-850 p-4">
                <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-indigo-400" />
                  <span>The 2-Minute Plain-English Intuition</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {data.quickIntuition}
                </p>
              </div>

              {/* The 3 Big Ideas */}
              <div className="rounded-2xl border border-slate-800 bg-slate-850 p-4">
                <h4 className="text-xs font-bold text-white mb-3">
                  🎯 The 3 Things Tested on 90% of Exams
                </h4>
                <div className="space-y-2">
                  {data.theThreeBigIdeas.map((idea, idx) => (
                    <div key={idx} className="text-xs text-slate-200 bg-slate-900/60 p-3 rounded-xl border border-slate-800/60">
                      {idea}
                    </div>
                  ))}
                </div>
              </div>

              {/* What to Safely Skip */}
              <div className="rounded-2xl border border-amber-500/20 bg-amber-950/20 p-4">
                <h4 className="text-xs font-bold text-amber-300 mb-1 flex items-center gap-1.5">
                  <span>✂️ What You Can Safely Skip For Now (Avoid Rabbit Holes)</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {data.whatYouCanSkipForNow}
                </p>
              </div>

              {/* First Micro Step */}
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4">
                <h4 className="text-xs font-bold text-emerald-300 mb-1 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Your Immediate 10-Minute Micro-Action</span>
                </h4>
                <p className="text-xs text-slate-200 font-medium">
                  {data.firstStepToStart}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-surface-950/90 flex items-center justify-between">
          <button
            onClick={closeExplainBehind}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition-colors"
          >
            Close
          </button>

          <button
            onClick={handleStartSprint}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 px-6 py-2.5 text-xs font-bold text-surface-950 shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
          >
            <Play className="h-4 w-4 fill-surface-950" />
            <span>Launch 25-Min Recovery Sprint</span>
          </button>
        </div>

      </div>
    </div>
  );
};
