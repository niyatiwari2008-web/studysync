import React, { useState, useEffect } from 'react';
import {
  Headphones,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Flame,
  Coffee,
  Waves,
  Music,
  CloudRain,
  Radio,
  Sliders
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { soundEngine } from '../../services/soundEngine';
import { MusicMood } from '../../types';

export const PersistentMusicDock: React.FC = () => {
  const {
    ambientSound,
    setAmbientSound,
    ambientVolume,
    setAmbientVolume,
    isAudioMuted,
    toggleAudioMute,
    musicMood,
    setMusicMood,
    isPlayingMusic,
    togglePlayMusic,
    focusMode,
    isFocusRunning
  } = useStudySync();

  const [waveformBars, setWaveformBars] = useState<number[]>([12, 24, 18, 32, 28, 14, 22, 35, 19, 27, 30, 16]);

  // Audio Waveform Animation Loop
  useEffect(() => {
    let animId: number;
    const updateWaveform = () => {
      if (isPlayingMusic && !isAudioMuted) {
        const freqData = soundEngine.getAudioFrequencyData();
        const bars: number[] = [];
        for (let i = 0; i < 14; i++) {
          const raw = freqData[i * 2] || Math.floor(Math.random() * 25 + 10);
          const normalized = Math.max(8, Math.min(38, Math.round((raw / 255) * 40)));
          bars.push(normalized);
        }
        setWaveformBars(bars);
      } else {
        setWaveformBars(new Array(14).fill(6));
      }
      animId = requestAnimationFrame(updateWaveform);
    };

    animId = requestAnimationFrame(updateWaveform);
    return () => cancelAnimationFrame(animId);
  }, [isPlayingMusic, isAudioMuted]);

  const soundPresets: Array<{ id: 'none' | 'rain' | 'binaural' | 'whitenoise' | 'lofi' | 'cafe'; label: string; icon: any }> = [
    { id: 'binaural', label: '40Hz Gamma', icon: Waves },
    { id: 'lofi', label: 'Lo-Fi Chill Chords', icon: Music },
    { id: 'rain', label: 'Gentle Rainfall', icon: CloudRain },
    { id: 'whitenoise', label: 'Deep Focus Noise', icon: Radio },
    { id: 'cafe', label: 'Cozy Library Cafe', icon: Coffee },
  ];

  const moodModes: Array<{ id: MusicMood; label: string; tone: string }> = [
    { id: 'deep_focus', label: '🧠 Deep Focus', tone: 'from-cyan-500 to-indigo-500' },
    { id: 'light_background', label: '🌿 Light Background', tone: 'from-emerald-500 to-teal-500' },
    { id: 'energize', label: '⚡ Energize', tone: 'from-amber-500 to-rose-500' },
  ];

  return (
    <aside aria-label="Audio player dock" className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800/80 bg-surface-950/85 backdrop-blur-2xl px-4 sm:px-6 lg:px-8 py-3 transition-colors">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Left: Play/Pause, Preset Selector & Mood Pill */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
          <button
            onClick={togglePlayMusic}
            aria-label={isPlayingMusic ? 'Pause focus audio' : 'Play focus audio'}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-glow-teal hover:brightness-110 active:scale-95 transition-all shrink-0"
          >
            {isPlayingMusic ? <Pause className="h-5 w-5 fill-white" /> : <Play className="h-5 w-5 fill-white ml-0.5" />}
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xs font-bold text-white capitalize">
                {ambientSound === 'none' ? 'Focus Audio Engine (Synthesizer)' : `${ambientSound} Generator`}
              </span>
              {isFocusRunning && (
                <span className="rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-2 py-0.2 text-[9px] font-bold uppercase">
                  {focusMode === 'work' ? '🧠 Study Block Flow' : '☕ Refresh Break'}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400">
              Web Audio Synthesizer • Mood-Adaptive Audio
            </p>
          </div>

          {/* Sound Preset Selector Dropdown */}
          <div className="hidden sm:flex items-center gap-1.5 ml-2">
            {soundPresets.map(preset => (
              <button
                key={preset.id}
                onClick={() => setAmbientSound(preset.id)}
                className={`flex items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-medium transition-all ${
                  ambientSound === preset.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-glow-teal'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                }`}
              >
                <preset.icon className="h-3 w-3" />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Center: Live Waveform Visualizer */}
        <div className="hidden lg:flex items-center gap-1 h-8 px-4 py-1 rounded-xl bg-slate-900/60 border border-slate-800/80">
          {waveformBars.map((height, idx) => (
            <div
              key={idx}
              className={`w-1 rounded-full transition-all duration-150 ${
                isPlayingMusic
                  ? musicMood === 'energize'
                    ? 'bg-gradient-to-t from-amber-400 to-rose-400'
                    : musicMood === 'light_background'
                    ? 'bg-gradient-to-t from-emerald-400 to-teal-400'
                    : 'bg-gradient-to-t from-cyan-400 to-indigo-400'
                  : 'bg-slate-700'
              }`}
              style={{ height: `${height}px` }}
            />
          ))}
        </div>

        {/* Right: Mood Selector Glowing Pills & Volume Control */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          
          {/* Mood Picker Glowing Pills */}
          <div className="flex items-center gap-1 bg-slate-900/60 p-1 rounded-2xl border border-slate-800">
            {moodModes.map(m => {
              const isActive = musicMood === m.id;

              return (
                <button
                  key={m.id}
                  onClick={() => {
                    setMusicMood(m.id);
                    if (isPlayingMusic) {
                      const sound = m.id === 'deep_focus' ? 'binaural' : m.id === 'energize' ? 'lofi' : 'rain';
                      setAmbientSound(sound);
                    }
                  }}
                  className={`rounded-xl px-2.5 py-1 text-[10px] font-bold transition-all ${
                    isActive
                      ? `bg-gradient-to-r ${m.tone} text-white shadow-glow-teal`
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2">
            <button onClick={toggleAudioMute} className="text-slate-400 hover:text-white transition-colors">
              {isAudioMuted || ambientVolume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isAudioMuted ? 0 : ambientVolume}
              onChange={e => setAmbientVolume(Number(e.target.value))}
              className="w-16 sm:w-20 accent-cyan-500 cursor-pointer"
            />
          </div>

        </div>

      </div>
    </aside>
  );
};
