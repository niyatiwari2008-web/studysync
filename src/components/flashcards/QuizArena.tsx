import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  Award,
  ArrowRight,
  RotateCcw,
  X,
  Zap,
  Loader2
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { QuizQuestion } from '../../types';
import { AiPlannerEngine } from '../../services/aiPlannerEngine';

export const QuizArena: React.FC = () => {
  const {
    triggerCelebration,
    isQuizArenaOpen,
    activeQuizTopic,
    closeQuizArena,
    settings
  } = useStudySync();

  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([
    {
      id: 'q1',
      topicId: 'CS201: DP',
      question: 'Which problem exhibits optimal substructure AND overlapping subproblems, making it suitable for Dynamic Programming?',
      options: [
        'A. Shortest path in a DAG (Directed Acyclic Graph)',
        'B. Longest simple path between two vertices in an arbitrary graph',
        'C. Determining if a graph contains an Eulerian path',
        'D. Generating all permutations of an array'
      ],
      correctIndex: 0,
      explanation: 'Shortest path in a DAG exhibits optimal substructure because subpaths of shortest paths are themselves shortest paths, with recurring subproblems solved via memoization.'
    },
    {
      id: 'q2',
      topicId: 'MATH240: Spectral Theory',
      question: 'If matrix A has an eigenvalue λ = 0, what can be definitively concluded about matrix A?',
      options: [
        'A. A is symmetric',
        'B. A is non-invertible (det(A) = 0)',
        'C. A has only non-negative entries',
        'D. A has trace equal to zero'
      ],
      correctIndex: 1,
      explanation: 'The determinant of a matrix is the product of all its eigenvalues. If λ = 0, then det(A) = 0, meaning matrix A has a non-trivial null space and is singular.'
    },
    {
      id: 'q3',
      topicId: 'PHYS150: Faraday & Lenz Law',
      question: 'According to Lenz Law, what is the physical purpose of the minus sign in emf = -dΦ/dt?',
      options: [
        'A. Mathematical convention for clockwise direction',
        'B. The induced current opposes the change in magnetic flux to conserve energy',
        'C. Accounts for thermal dissipation in the resistor',
        'D. Indicates electrostatic potential divergence'
      ],
      correctIndex: 1,
      explanation: 'Lenz Law enforces the conservation of energy: if the induced field aided the change, it would create runaway free energy.'
    },
    {
      id: 'q4',
      topicId: 'CS201: Shortest Paths',
      question: 'Why does Dijkstra algorithm fail to guarantee shortest path on graphs with negative edge weights?',
      options: [
        'A. It requires a fibonacci heap to run',
        'B. It greedily finalizes distances once extracted from the priority queue without re-evaluating',
        'C. It only works on bipartite graphs',
        'D. The adjacency list size explodes asymptotically'
      ],
      correctIndex: 1,
      explanation: 'Dijkstra greedy invariant assumes that adding non-negative edges never decreases distance to already finalized vertices.'
    },
    {
      id: 'q5',
      topicId: 'COG100: Retinotopy',
      question: 'What is the visual cortex equivalent of a 2D convolutional filter kernel?',
      options: [
        'A. Hippocampal place field',
        'B. V1 simple cell receptive field oriented line detector',
        'C. Cerebellar Purkinje arbor',
        'D. Corpus callosum axonal bundle'
      ],
      correctIndex: 1,
      explanation: 'Hubel and Wiesel showed V1 simple cells respond selectively to oriented bars of light, exactly mirroring spatial convolutions.'
    }
  ]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  useEffect(() => {
    if (activeQuizTopic) {
      setLoading(true);
      setCurrentIdx(0);
      setSelectedOpt(null);
      setIsAnswered(false);
      setScore(0);
      setQuizDone(false);

      AiPlannerEngine.generate5QuestionQuiz(
        activeQuizTopic.courseCode,
        activeQuizTopic.title,
        settings.anthropicApiKey
      ).then(res => {
        if (res && res.length > 0) {
          setQuestions(res);
        }
        setLoading(false);
      });
    }
  }, [activeQuizTopic, settings.anthropicApiKey]);

  const currentQ = questions[currentIdx] || questions[0];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      setScore(prev => prev + 1);
      triggerCelebration();
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setQuizDone(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizDone(false);
  };

  // If used as modal
  const content = (
    <div className="space-y-5">
      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center space-y-3">
          <Loader2 className="h-8 w-8 text-cyan-400 animate-spin" />
          <p className="text-xs font-medium text-slate-300">
            SyncBrain is synthesizing 5 high-yield exam retention questions...
          </p>
        </div>
      ) : quizDone ? (
        <div className="glass-card rounded-2xl p-8 border border-slate-800 text-center space-y-4 max-w-lg mx-auto">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white mx-auto shadow-glow-teal">
            <Award className="h-8 w-8" />
          </div>
          <h3 className="font-display text-2xl font-bold text-white">Quiz Challenge Complete!</h3>
          <p className="text-sm text-slate-300">
            You scored <strong className="text-cyan-300 text-lg font-bold">{score} / {questions.length}</strong> ({Math.round((score / questions.length) * 100)}%)
          </p>
          <p className="text-xs text-slate-400">
            {score >= 4 ? '🌟 Excellent retention! Exam readiness improved.' : '💡 Review the explanations below to solidify invariant concepts.'}
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 px-6 py-2.5 text-xs font-bold text-surface-950 shadow-glow-teal transition-all"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Retake Quiz</span>
            </button>
            {isQuizArenaOpen && (
              <button
                onClick={closeQuizArena}
                className="rounded-xl border border-slate-700 bg-slate-800 px-5 py-2.5 text-xs font-semibold text-slate-300"
              >
                Close Arena
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Quiz Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/60">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-400" />
              <span className="text-xs font-bold uppercase text-purple-300">
                {activeQuizTopic ? `${activeQuizTopic.courseCode}: ${activeQuizTopic.title}` : 'Active Recall Challenge'}
              </span>
            </div>
            <span className="text-xs font-semibold text-slate-400">
              Question {currentIdx + 1} of {questions.length}
            </span>
          </div>

          {/* Question */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
              {currentQ.topicId}
            </span>
            <h3 className="font-display text-base font-bold text-white leading-snug">
              {currentQ.question}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((option, idx) => {
              let optionStyle = 'border-slate-800 bg-slate-900/60 text-slate-200 hover:border-slate-700 hover:bg-slate-850';

              if (isAnswered) {
                if (idx === currentQ.correctIndex) {
                  optionStyle = 'border-emerald-500/60 bg-emerald-950/40 text-emerald-200 font-semibold shadow-glow-emerald';
                } else if (selectedOpt === idx) {
                  optionStyle = 'border-rose-500/60 bg-rose-950/40 text-rose-200 font-semibold';
                } else {
                  optionStyle = 'border-slate-800/40 bg-slate-900/20 text-slate-500 opacity-50';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered}
                  className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-xs text-left transition-all ${optionStyle}`}
                >
                  <span>{option}</span>
                  {isAnswered && idx === currentQ.correctIndex && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 ml-2" />
                  )}
                  {isAnswered && selectedOpt === idx && idx !== currentQ.correctIndex && (
                    <XCircle className="h-4 w-4 text-rose-400 shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box */}
          {isAnswered && (
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 space-y-3 animate-in fade-in duration-200">
              <p className="text-xs text-slate-200 leading-relaxed">
                <strong className="text-cyan-300 font-bold block mb-1">💡 Conceptual Explanation:</strong>
                {currentQ.explanation}
              </p>

              <div className="flex justify-end">
                <button
                  onClick={handleNext}
                  className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 transition-all"
                >
                  <span>{currentIdx < questions.length - 1 ? 'Next Question' : 'Complete Quiz'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );

  if (isQuizArenaOpen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in">
        <div className="relative w-full max-w-2xl rounded-3xl border border-slate-700 bg-surface-900 shadow-2xl p-6 overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-cyan-400" />
              5-Question Active Recall Arena
            </h3>
            <button onClick={closeQuizArena} className="text-slate-400 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          </div>
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800/80 max-w-2xl mx-auto space-y-5">
      {content}
    </div>
  );
};
