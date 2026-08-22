import React, { useState } from 'react';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Headphones,
  Sparkles,
  Flame,
  CheckCircle2,
  Clock,
  Music,
  Radio
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { ZenModeOverlay } from './ZenModeOverlay';

export const FocusTimer: React.FC = () => {
  const {
    focusMinutesRemaining,
    isFocusRunning,
    focusMode,
    activeFocusTopic,
    completedPomodorosToday,
    startFocusTimer,
    pauseFocusTimer,
    resetFocusTimer,
    setFocusMinutes,
    ambientSound,
    setAmbientSound,
    ambientVolume,
    setAmbientVolume,
    isAudioMuted,
    toggleAudioMute,
    setIsZenMode,
    focusLogs,
    courses,
    schedule
  } = useStudySync();

  const [customTopicInput, setCustomTopicInput] = useState(activeFocusTopic);

  const mins = Math.floor(focusMinutesRemaining / 60);
  const secs = focusMinutesRemaining % 60;
  const timeFormatted = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  const totalTimeSeconds = focusMode === 'work' ? 50 * 60 : 10 * 60;
  const progressPct = Math.min(100, Math.max(0, ((totalTimeSeconds - focusMinutesRemaining) / totalTimeSeconds) * 100));

  const ambientCards: Array<{
    id: 'rain' | 'binaural' | 'lofi' | 'whitenoise' | 'cafe';
    title: string;
    desc: string;
    icon: string;
    tag: string;
  }> = [
    {
      id: 'rain',
      title: 'Warm Rainfall',
      desc: 'Pink-noise filtered rhythmic precipitation for alpha waves.',
      icon: '🌧️',
      tag: 'Calm Focus'
    },
    {
      id: 'binaural',
      title: '40Hz Gamma Waves',
      desc: 'Synchronized stereo carrier beats for complex problem solving.',
      icon: '🧠',
      tag: 'Peak Logic'
    },
    {
      id: 'lofi',
      title: 'Lo-Fi Ambient Pad',
      desc: 'Warm analog synthesizer neo-soul chords (Dmaj7-Bm7-Em7).',
      icon: '🎵',
      tag: 'Flow State'
    },
    {
      id: 'whitenoise',
      title: 'Deep Brown Noise',
      desc: 'Heavy low-frequency broadband masking for ADHD & focus.',
      icon: '🌊',
      tag: 'Sound Mask'
    },
    {
      id: 'cafe',
      title: 'Quiet Library',
      desc: 'Subtle ambient acoustics and gentle room murmur.',
      icon: '☕',
      tag: 'Studying'
    },
  ];

  return (
    <div className="space-y-6">
      <ZenModeOverlay />

      {/* Top Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/80 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Timer className="h-6 w-6 text-cyan-400" />
              <h1 className="font-display text-2xl font-extrabold text-white tracking-tight">
                Focus Station & Deep Work Studio
              </h1>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Circadian rhythm-aligned Pomodoro timer with built-in Web Audio ambient sound synthesizer.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsZenMode(true)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
            >
              <Maximize2 className="h-4 w-4" />
              <span>Launch Zen Mode</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Focus Control & Ambient Synthesizer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 7 Cols: The Pomodoro Engine */}
        <div className="lg:col-span-7 glass-card rounded-2xl p-6 border border-slate-800/80 flex flex-col justify-between items-center text-center relative overflow-hidden">
          
          {/* Preset Buttons */}
          <div className="w-full flex items-center justify-between gap-2 mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Timer Presets</span>
            <div className="flex gap-1.5">
              {[
                { label: '25/5 Pomodoro', work: 25 },
                { label: '50/10 Ultradian', work: 50 },
                { label: '90/20 Deep Flow', work: 90 },
              ].map(p => (
                <button
                  key={p.label}
                  onClick={() => {
                    pauseFocusTimer();
                    setFocusMinutes(p.work);
                  }}
                  className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-300 border border-slate-800 hover:border-cyan-500/40 hover:text-white transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active Focus Topic Selector */}
          <div className="w-full max-w-md mb-6">
            <label className="text-[11px] font-semibold text-slate-400 block mb-1">CURRENT FOCUS OBJECTIVE</label>
            <input
              type="text"
              value={customTopicInput}
              onChange={e => setCustomTopicInput(e.target.value)}
              onBlur={() => startFocusTimer(customTopicInput)}
              className="w-full text-center font-semibold text-sm rounded-xl border border-slate-700 bg-slate-900/90 py-2 text-white focus:border-cyan-500 outline-none"
              placeholder="What are you mastering in this block?"
            />
          </div>

          {/* Big Circular Dial / Timer */}
          <div className="relative my-4 flex items-center justify-center">
            {/* Ambient circular glow */}
            <div className="absolute h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

            <div className="relative h-72 w-72 rounded-full border-4 border-slate-800 flex flex-col items-center justify-center shadow-glass bg-slate-900/80">
              
              <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-2 ${
                focusMode === 'work'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
              }`}>
                {focusMode === 'work' ? 'Deep Work Sprint' : 'Restorative Break'}
              </span>

              <div className="font-display text-6xl font-black text-white tracking-tight drop-shadow-md select-none">
                {timeFormatted}
              </div>

              <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                <span>{completedPomodorosToday} Pomodoros Today</span>
              </p>
            </div>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={resetFocusTimer}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="h-5 w-5" />
            </button>

            <button
              onClick={isFocusRunning ? pauseFocusTimer : () => startFocusTimer(customTopicInput)}
              className="flex h-16 px-8 items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-display text-base font-bold shadow-glow-teal hover:scale-105 active:scale-95 transition-all"
            >
              {isFocusRunning ? (
                <>
                  <Pause className="h-6 w-6" />
                  <span>Pause Sprint</span>
                </>
              ) : (
                <>
                  <Play className="h-6 w-6 fill-white" />
                  <span>Start Focus Session</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsZenMode(true)}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
              title="Zen Mode"
            >
              <Maximize2 className="h-5 w-5" />
            </button>
          </div>

        </div>

        {/* Right 5 Cols: Ambient Synthesizer Engine */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-slate-800/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Headphones className="h-5 w-5 text-cyan-400" />
                <h3 className="font-display text-base font-bold text-white">Ambient Sound Generator</h3>
              </div>
              <button
                onClick={toggleAudioMute}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white bg-slate-800 px-2.5 py-1 rounded-lg transition-colors"
              >
                {isAudioMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{isAudioMuted ? 'Unmute' : 'Mute'}</span>
              </button>
            </div>

            {/* Volume Slider */}
            <div className="mb-5 rounded-xl bg-slate-900/90 border border-slate-800 p-3">
              <div className="flex justify-between text-xs text-slate-400 mb-1">
                <span>Volume Level</span>
                <span className="text-cyan-300 font-mono font-semibold">{Math.round(ambientVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={ambientVolume}
                onChange={e => setAmbientVolume(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Presets List */}
            <div className="space-y-2">
              {ambientCards.map(sound => {
                const isActive = ambientSound === sound.id;

                return (
                  <div
                    key={sound.id}
                    onClick={() => setAmbientSound(isActive ? 'none' : sound.id)}
                    className={`flex items-center justify-between rounded-xl p-3 border cursor-pointer transition-all ${
                      isActive
                        ? 'border-cyan-500/50 bg-cyan-950/30 shadow-glow-teal'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{sound.icon}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-white">{sound.title}</h4>
                          <span className="text-[10px] text-cyan-400 bg-cyan-950 px-1.5 py-0.2 rounded border border-cyan-500/20">
                            {sound.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 line-clamp-1">{sound.desc}</p>
                      </div>
                    </div>

                    <div className="shrink-0 ml-2">
                      {isActive ? (
                        <span className="flex h-3 w-3 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                        </span>
                      ) : (
                        <Radio className="h-4 w-4 text-slate-600" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] text-slate-500 pt-4 border-t border-slate-800/60 mt-4 text-center">
            Synthesized live in-browser via Web Audio API. Zero bandwidth, infinite audio loops.
          </p>
        </div>

      </div>

      {/* Completed Sessions Log */}
      <div className="glass-card rounded-2xl p-5 border border-slate-800/80">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="h-5 w-5 text-indigo-400" />
          <h3 className="font-display text-base font-bold text-white">Today's Focus Log</h3>
        </div>

        <div className="space-y-2">
          {focusLogs.map(log => (
            <div
              key={log.id}
              className="flex items-center justify-between rounded-xl bg-slate-900/60 p-3 text-xs border border-slate-800/60"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span className="font-semibold text-slate-200">{log.topicTitle}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                {log.ambientSoundUsed && log.ambientSoundUsed !== 'none' && (
                  <span className="capitalize text-[11px] text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                    {log.ambientSoundUsed}
                  </span>
                )}
                <span>{log.durationMinutes} mins</span>
                <span className="font-mono text-slate-500">{log.completedAt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
