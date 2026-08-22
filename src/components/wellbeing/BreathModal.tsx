import React, { useState, useEffect } from 'react';
import { X, Heart, Wind, Sparkles } from 'lucide-react';

interface BreathModalProps {
  onClose: () => void;
}

export const BreathModal: React.FC<BreathModalProps> = ({ onClose }) => {
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Rest'>('Inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev > 1) return prev - 1;

        // Transition phase
        setPhase(current => {
          if (current === 'Inhale') return 'Hold';
          if (current === 'Hold') return 'Exhale';
          if (current === 'Exhale') return 'Rest';
          setCyclesCompleted(c => c + 1);
          return 'Inhale';
        });
        return 4;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-md flex flex-col items-center justify-between rounded-3xl border border-slate-700 bg-surface-900/90 p-8 shadow-2xl text-center space-y-6">
        
        <div className="w-full flex items-center justify-between">
          <span className="text-xs uppercase font-bold text-cyan-400 tracking-wider">
            Box Breathing 4-4-4-4 Protocol
          </span>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Big Breathing Circle */}
        <div className="relative my-4 flex items-center justify-center">
          <div
            className={`h-56 w-56 rounded-full border-4 transition-all duration-1000 flex flex-col items-center justify-center ${
              phase === 'Inhale'
                ? 'scale-125 border-cyan-400 bg-cyan-500/20 shadow-glow-teal'
                : phase === 'Hold'
                ? 'scale-125 border-purple-400 bg-purple-500/20 shadow-glow-indigo'
                : phase === 'Exhale'
                ? 'scale-90 border-emerald-400 bg-emerald-500/20 shadow-glow-emerald'
                : 'scale-90 border-slate-600 bg-slate-800/40'
            }`}
          >
            <Wind className="h-8 w-8 text-white mb-2 animate-bounce" />
            <h3 className="font-display text-3xl font-extrabold text-white">{phase}</h3>
            <p className="text-2xl font-mono font-bold text-cyan-300 mt-1">{secondsLeft}s</p>
          </div>
        </div>

        <div>
          <p className="text-xs text-slate-300 font-medium">
            Cycles Completed: <strong className="text-white">{cyclesCompleted}</strong> • Reduces cortisol & resets working memory
          </p>
        </div>

        <button
          onClick={onClose}
          className="rounded-xl bg-slate-800 hover:bg-slate-700 px-6 py-2 text-xs font-semibold text-white transition-colors"
        >
          Finish Session
        </button>

      </div>
    </div>
  );
};
