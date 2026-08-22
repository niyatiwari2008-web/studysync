import React, { useState, useEffect } from 'react';
import { Minimize2, Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Check } from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';

export const ZenModeOverlay: React.FC = () => {
  const {
    isZenMode,
    setIsZenMode,
    focusMinutesRemaining,
    isFocusRunning,
    focusMode,
    activeFocusTopic,
    startFocusTimer,
    pauseFocusTimer,
    resetFocusTimer,
    ambientSound,
    setAmbientSound,
    isAudioMuted,
    toggleAudioMute
  } = useStudySync();

  const [scratchNotes, setScratchNotes] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZenMode(false);
      if (e.code === 'Space' && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (isFocusRunning) pauseFocusTimer();
        else startFocusTimer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZenMode, isFocusRunning, setIsZenMode, startFocusTimer, pauseFocusTimer]);

  if (!isZenMode) return null;

  const mins = Math.floor(focusMinutesRemaining / 60);
  const secs = focusMinutesRemaining % 60;
  const timeFormatted = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-surface-950/95 backdrop-blur-2xl p-6 sm:p-10 text-white animate-in fade-in duration-300">
      
      {/* Top Zen Bar */}
      <div className="w-full max-w-4xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
            Zen Flow Studio • {focusMode === 'work' ? 'Deep Work' : 'Restorative Break'}
          </span>
        </div>

        <button
          onClick={() => setIsZenMode(false)}
          className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-500 transition-colors"
        >
          <Minimize2 className="h-4 w-4" />
          <span>Exit Zen (Esc)</span>
        </button>
      </div>

      {/* Center Timer & Topic Focus */}
      <div className="text-center space-y-6 max-w-xl">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-wider text-cyan-400 font-bold px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30">
            {focusMode === 'work' ? 'Active Objective' : 'Break Time'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            {activeFocusTopic}
          </h2>
        </div>

        {/* Big Glow Timer */}
        <div className="relative flex items-center justify-center">
          <div className="font-display text-7xl sm:text-9xl font-black tracking-tight text-white drop-shadow-[0_0_40px_rgba(6,182,212,0.35)] select-none">
            {timeFormatted}
          </div>
        </div>

        {/* Primary Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={resetFocusTimer}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
            title="Reset Session"
          >
            <RotateCcw className="h-5 w-5" />
          </button>

          <button
            onClick={isFocusRunning ? pauseFocusTimer : () => startFocusTimer()}
            className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-glow-teal hover:scale-105 active:scale-95 transition-all"
          >
            {isFocusRunning ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 fill-white ml-0.5" />}
          </button>

          <button
            onClick={toggleAudioMute}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
            title="Mute Ambient Sound"
          >
            {isAudioMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Bottom Scratchpad */}
      <div className="w-full max-w-lg">
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-3 backdrop-blur-xl">
          <textarea
            rows={2}
            value={scratchNotes}
            onChange={e => setScratchNotes(e.target.value)}
            placeholder="Quick scratchpad: Dump random thoughts here to keep focus clear..."
            className="w-full bg-transparent text-xs text-slate-300 placeholder-slate-500 outline-none resize-none"
          />
        </div>
      </div>

    </div>
  );
};
