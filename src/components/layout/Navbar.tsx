import React, { useState } from 'react';
import {
  Sparkles,
  Flame,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Settings,
  AlertTriangle,
  HeartPulse,
  BrainCircuit,
  Headphones,
  Maximize2
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { useTheme } from '../../context/ThemeContext';

interface NavbarProps {
  onOpenSettings: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSettings }) => {
  const {
    academicHealthScore,
    totalBacklogHours,
    studyStreakDays,
    ambientSound,
    setAmbientSound,
    isAudioMuted,
    toggleAudioMute,
    setIsAiDrawerOpen,
    setIsZenMode,
    settings,
    setActiveTab
  } = useStudySync();

  const { theme, toggleTheme } = useTheme();
  const [showAudioMenu, setShowAudioMenu] = useState(false);

  const soundOptions: Array<{ id: 'none' | 'rain' | 'binaural' | 'whitenoise' | 'lofi' | 'cafe'; label: string; icon: string }> = [
    { id: 'none', label: 'Off', icon: '⏹️' },
    { id: 'rain', label: 'Rainfall', icon: '🌧️' },
    { id: 'binaural', label: '40Hz Gamma', icon: '🧠' },
    { id: 'lofi', label: 'Lo-Fi Chill', icon: '🎵' },
    { id: 'whitenoise', label: 'Deep Focus Noise', icon: '🌊' },
    { id: 'cafe', label: 'Quiet Library', icon: '☕' },
  ];

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-800/60 bg-surface-950/70 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left: Brand / Logo */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setActiveTab('dashboard')}
            className="group flex items-center gap-3 cursor-pointer select-none"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 shadow-glow-teal transition-transform group-hover:scale-105">
              <BrainCircuit className="h-5 w-5 text-white" />
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 opacity-40 blur group-hover:opacity-75 transition-opacity" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-xl font-bold tracking-tight text-white">StudySync</span>
                <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-400 border border-cyan-500/30">AI COPILOT</span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">Intelligent Academic & Backlog Engine</p>
            </div>
          </div>
        </div>

        {/* Center: Vitals & Quick Ambient Bar */}
        <div className="hidden md:flex items-center gap-3">
          {/* Health Score Pill */}
          <div 
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/60 px-3 py-1.5 backdrop-blur-md cursor-pointer hover:border-cyan-500/40 transition-colors"
          >
            <HeartPulse className="h-4 w-4 text-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-400">Health:</span>
            <span className={`text-xs font-bold ${academicHealthScore > 80 ? 'text-emerald-400' : academicHealthScore > 60 ? 'text-amber-400' : 'text-rose-400'}`}>
              {academicHealthScore}/100
            </span>
          </div>

          {/* Backlog Alert Pill */}
          {totalBacklogHours > 0 && (
            <div 
              onClick={() => setActiveTab('backlog')}
              className="flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-950/30 px-3 py-1.5 backdrop-blur-md cursor-pointer hover:bg-rose-900/40 transition-colors"
            >
              <AlertTriangle className="h-4 w-4 text-rose-400" />
              <span className="text-xs text-rose-300 font-medium">{totalBacklogHours}h Backlog</span>
            </div>
          )}

          {/* Study Streak */}
          <div className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-950/20 px-3 py-1.5 backdrop-blur-md">
            <Flame className="h-4 w-4 text-amber-400 fill-amber-400/30" />
            <span className="text-xs font-semibold text-amber-300">{studyStreakDays}d streak</span>
          </div>

          {/* Ambient Sound Menu */}
          <div className="relative">
            <button
              onClick={() => setShowAudioMenu(!showAudioMenu)}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-all ${
                ambientSound !== 'none'
                  ? 'border-cyan-500/50 bg-cyan-950/40 text-cyan-300 shadow-glow-teal'
                  : 'border-slate-700/60 bg-slate-900/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Headphones className="h-3.5 w-3.5" />
              <span className="capitalize">{ambientSound === 'none' ? 'Ambient' : ambientSound}</span>
              {ambientSound !== 'none' && (
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
              )}
            </button>

            {showAudioMenu && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-800 bg-slate-900/95 p-2 shadow-2xl backdrop-blur-xl z-50">
                <div className="mb-2 px-2 py-1 flex items-center justify-between border-b border-slate-800">
                  <span className="text-[11px] font-semibold text-slate-400">FOCUS SOUNDS</span>
                  <button onClick={toggleAudioMute} className="text-slate-400 hover:text-white">
                    {isAudioMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                </div>
                <div className="space-y-1">
                  {soundOptions.map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setAmbientSound(opt.id);
                        setShowAudioMenu(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        ambientSound === opt.id
                          ? 'bg-cyan-500/20 text-cyan-300'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{opt.icon}</span>
                        <span>{opt.label}</span>
                      </span>
                      {ambientSound === opt.id && <span className="text-cyan-400 text-xs">●</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Actions, AI Copilot, Theme, Settings */}
        <div className="flex items-center gap-2.5">
          {/* Zen Mode Button */}
          <button
            onClick={() => setIsZenMode(true)}
            title="Zen Focus Mode"
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
          >
            <Maximize2 className="h-4 w-4" />
          </button>

          {/* AI Copilot Primary Trigger */}
          <button
            onClick={() => setIsAiDrawerOpen(true)}
            className="group relative flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-glow-teal transition-all hover:brightness-110 active:scale-95"
          >
            <Sparkles className="h-4 w-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline">Ask SyncBrain</span>
            <span className="sm:hidden">AI</span>
            <div className="absolute -bottom-0.5 left-2 right-2 h-0.5 bg-cyan-300/60 blur-[1px]" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
            title="Toggle Light/Dark Theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-indigo-400" />}
          </button>

          {/* Settings Trigger */}
          <button
            onClick={onOpenSettings}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
            title="Settings & API Key"
          >
            <Settings className="h-4 w-4" />
          </button>

          {/* Student Profile Avatar */}
          <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-slate-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-500 text-xs font-bold text-white shadow-inner">
              {settings.studentName.charAt(0)}
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-slate-200 leading-tight">{settings.studentName}</p>
              <p className="text-[10px] text-slate-400 leading-tight">{settings.university}</p>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
