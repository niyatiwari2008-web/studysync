import React, { useState } from 'react';
import {
  Sparkles,
  RotateCw,
  Plus,
  Brain,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Code,
  Flame,
  Layers,
  Award
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { CardGeneratorModal } from './CardGeneratorModal';
import { QuizArena } from './QuizArena';

export const FlashcardDeck: React.FC = () => {
  const { flashcards, reviewFlashcard, courses, triggerCelebration } = useStudySync();

  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>('all');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showGenModal, setShowGenModal] = useState<boolean>(false);

  const filteredCards = flashcards.filter(c => {
    if (selectedCourseFilter === 'all') return true;
    return c.courseCode === selectedCourseFilter || c.courseId === selectedCourseFilter;
  });

  const currentCard = filteredCards[currentCardIndex % Math.max(1, filteredCards.length)];

  const handleRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!currentCard) return;
    reviewFlashcard(currentCard.id, rating);
    setIsFlipped(false);
    setCurrentCardIndex(prev => (prev + 1) % filteredCards.length);
  };

  const masteredCount = flashcards.filter(c => c.status === 'mastered').length;
  const learningCount = flashcards.filter(c => c.status === 'learning').length;
  const newCount = flashcards.filter(c => c.status === 'new').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/80 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-6 w-6 text-purple-400" />
              <h1 className="font-display text-2xl font-extrabold text-white tracking-tight">
                Active Recall & Spaced Repetition Arena
              </h1>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Combines 3D Leitner interval scheduling with AI automated high-yield card extraction.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Mode toggle */}
            <div className="flex items-center rounded-xl bg-slate-900/80 p-1 border border-slate-800 text-xs">
              <button
                onClick={() => setMode('flashcards')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  mode === 'flashcards'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Spaced Recall Cards
              </button>
              <button
                onClick={() => setMode('quiz')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  mode === 'quiz'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Quiz Challenge
              </button>
            </div>

            <button
              onClick={() => setShowGenModal(true)}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-glow-indigo hover:brightness-110 transition-all"
            >
              <Sparkles className="h-4 w-4" />
              <span>AI Generate Cards</span>
            </button>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/60">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-300 text-xs font-bold">
              {flashcards.length}
            </div>
            <span className="text-xs text-slate-400">Total Cards</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 text-xs font-bold border border-emerald-500/30">
              {masteredCount}
            </div>
            <span className="text-xs text-emerald-300">Mastered (Interval &gt; 3d)</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold border border-cyan-500/30">
              {learningCount}
            </div>
            <span className="text-xs text-cyan-300">In Active Learning</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300 text-xs font-bold border border-purple-500/30">
              {newCount}
            </div>
            <span className="text-xs text-purple-300">New Due Today</span>
          </div>
        </div>
      </div>

      {mode === 'quiz' ? (
        <QuizArena />
      ) : (
        <div className="space-y-5">
          {/* Course filter pill bar */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-semibold mr-1">Filter by Course:</span>
            <button
              onClick={() => {
                setSelectedCourseFilter('all');
                setCurrentCardIndex(0);
              }}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                selectedCourseFilter === 'all'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All Courses ({flashcards.length})
            </button>
            {courses.map(c => (
              <button
                key={c.id}
                onClick={() => {
                  setSelectedCourseFilter(c.code);
                  setCurrentCardIndex(0);
                }}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  selectedCourseFilter === c.code
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {c.code}
              </button>
            ))}
          </div>

          {/* 3D Flashcard Player */}
          {filteredCards.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center text-slate-500 max-w-lg mx-auto">
              <Brain className="h-10 w-10 mx-auto mb-2 opacity-50 text-purple-400" />
              <p className="text-sm font-semibold text-slate-300">No flashcards for this filter.</p>
              <button
                onClick={() => setShowGenModal(true)}
                className="mt-3 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/30 px-4 py-1.5 text-xs font-bold"
              >
                AI Generate Cards
              </button>
            </div>
          ) : (
            <div className="max-w-xl mx-auto space-y-4">
              
              {/* Card Container with 3D Flip */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="perspective-1000 w-full h-80 sm:h-96 cursor-pointer select-none"
              >
                <div
                  className={`relative w-full h-full rounded-3xl transition-transform duration-500 transform-style-3d shadow-2xl border ${
                    isFlipped
                      ? 'rotate-y-180 border-purple-500/40 bg-slate-900/90'
                      : 'border-slate-700/80 bg-slate-900/80 hover:border-cyan-500/50'
                  }`}
                >
                  
                  {/* FRONT: Question */}
                  <div className="absolute inset-0 backface-hidden p-6 sm:p-8 flex flex-col justify-between rounded-3xl">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                        {currentCard.courseCode} • {currentCard.topicTitle}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">
                        Card {currentCardIndex + 1} / {filteredCards.length}
                      </span>
                    </div>

                    <div className="text-center space-y-3">
                      <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">QUESTION</p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-relaxed">
                        {currentCard.question}
                      </h3>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                      <RotateCw className="h-3.5 w-3.5" />
                      <span>Click card or spacebar to flip</span>
                    </div>
                  </div>

                  {/* BACK: Answer & Explanation */}
                  <div className="absolute inset-0 rotate-y-180 backface-hidden p-6 sm:p-8 flex flex-col justify-between rounded-3xl bg-slate-900/95 overflow-y-auto">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-purple-950/60 px-2.5 py-1 rounded-lg border border-purple-500/30">
                        CONCEPTUAL ANSWER
                      </span>
                      <span className="text-xs text-slate-500 font-mono">
                        Ease: {currentCard.easeFactor}x • Interval: {currentCard.interval}d
                      </span>
                    </div>

                    <div className="space-y-3 my-auto">
                      <p className="text-sm text-slate-200 leading-relaxed font-medium">
                        {currentCard.answer}
                      </p>

                      {currentCard.codeSnippet && (
                        <pre className="p-3 rounded-xl bg-surface-950 text-cyan-300 font-mono text-xs overflow-x-auto border border-slate-800 text-left">
                          {currentCard.codeSnippet}
                        </pre>
                      )}
                    </div>

                    <p className="text-[11px] text-slate-500 text-center">
                      Rate your recall below to set next review interval
                    </p>
                  </div>

                </div>
              </div>

              {/* Spaced Repetition Action Buttons (Visible after flip or directly available) */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                <button
                  onClick={() => handleRate('again')}
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-rose-500/30 bg-rose-950/30 hover:bg-rose-900/40 text-rose-300 transition-colors"
                >
                  <span className="text-xs font-bold">Again</span>
                  <span className="text-[10px] text-slate-400">&lt; 1 day</span>
                </button>

                <button
                  onClick={() => handleRate('hard')}
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-amber-500/30 bg-amber-950/30 hover:bg-amber-900/40 text-amber-300 transition-colors"
                >
                  <span className="text-xs font-bold">Hard</span>
                  <span className="text-[10px] text-slate-400">+20% int</span>
                </button>

                <button
                  onClick={() => handleRate('good')}
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-cyan-500/30 bg-cyan-950/30 hover:bg-cyan-900/40 text-cyan-300 transition-colors"
                >
                  <span className="text-xs font-bold">Good</span>
                  <span className="text-[10px] text-slate-400">~3 days</span>
                </button>

                <button
                  onClick={() => handleRate('easy')}
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl border border-emerald-500/30 bg-emerald-950/30 hover:bg-emerald-900/40 text-emerald-300 transition-colors"
                >
                  <span className="text-xs font-bold">Easy</span>
                  <span className="text-[10px] text-slate-400">~7 days</span>
                </button>
              </div>

            </div>
          )}
        </div>
      )}

      {/* Generator Modal */}
      {showGenModal && <CardGeneratorModal onClose={() => setShowGenModal(false)} />}
    </div>
  );
};
