import React, { useState } from 'react';
import { Sparkles, Plus, Check, ArrowRight, CornerDownLeft } from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { AiPlannerEngine } from '../../services/aiPlannerEngine';

export const QuickAddBar: React.FC = () => {
  const { executeQuickAdd, courses } = useStudySync();
  const [inputVal, setInputVal] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    executeQuickAdd(inputVal.trim());
    setInputVal('');
  };

  const preview = inputVal.trim() ? AiPlannerEngine.parseQuickAdd(inputVal, courses) : null;

  const quickPrompts = [
    'Chemistry assignment due next Friday at 5pm',
    'Watch 45m Graph Algorithms video tomorrow',
    'PHYS150 problem set for 30 mins',
    'Math midterm prep 1 hour on Monday'
  ];

  return (
    <div className="w-full relative">
      <form
        onSubmit={handleSubmit}
        className={`relative flex items-center rounded-2xl border transition-all duration-300 ${
          isFocused
            ? 'border-cyan-500/80 bg-slate-900/90 shadow-glow-teal'
            : 'border-slate-800/80 bg-slate-900/50 hover:border-slate-700/80'
        } backdrop-blur-xl p-1.5`}
      >
        <div className="flex items-center justify-center pl-3 pr-2 text-cyan-400">
          <Sparkles className="h-4 w-4 animate-pulse" />
        </div>

        <input
          type="text"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Natural-language quick add: 'Chemistry assignment due next Friday at 5pm'..."
          className="flex-1 bg-transparent px-2 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none"
        />

        {inputVal.trim() && (
          <button
            type="submit"
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
          >
            <span>Add Block</span>
            <CornerDownLeft className="h-3.5 w-3.5" />
          </button>
        )}
      </form>

      {/* Live Natural Language Parsing Preview Chip */}
      {preview && isFocused && (
        <div className="absolute top-full left-0 right-0 mt-2 z-40 rounded-xl border border-cyan-500/30 bg-slate-950/95 backdrop-blur-2xl p-3 shadow-2xl animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between text-[11px] mb-2">
            <span className="font-bold text-cyan-400 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              AI Natural-Language Intent Parser
            </span>
            <span className="text-slate-400">Press Enter to Slot</span>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px]">
            <span className="rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2.5 py-1 font-medium">
              📝 Title: {preview.title}
            </span>
            <span className="rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 font-medium">
              🗓️ Date: {preview.date}
            </span>
            <span className="rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-1 font-medium">
              ⏱️ Duration: {preview.durationMinutes}m ({preview.startTime} - {preview.endTime})
            </span>
            <span className="rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2.5 py-1 font-medium uppercase font-mono">
              🏷️ Type: {preview.type}
            </span>
            {preview.courseId && (
              <span className="rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 font-medium">
                🎓 Course: {preview.courseId}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Suggested Quick Add Chips when idle */}
      {!inputVal && isFocused && (
        <div className="absolute top-full left-0 right-0 mt-2 z-40 rounded-xl border border-slate-800 bg-slate-950/95 backdrop-blur-2xl p-3 shadow-2xl">
          <p className="text-[11px] font-semibold text-slate-400 mb-2">Try quick examples:</p>
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                type="button"
                onMouseDown={() => {
                  setInputVal(prompt);
                  executeQuickAdd(prompt);
                  setInputVal('');
                }}
                className="rounded-lg border border-slate-800 bg-slate-900/80 hover:border-cyan-500/40 hover:text-cyan-300 px-2.5 py-1 text-[11px] text-slate-300 transition-colors text-left"
              >
                + {prompt}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
