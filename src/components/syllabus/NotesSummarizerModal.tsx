import React, { useState } from 'react';
import {
  FileText,
  X,
  Sparkles,
  Plus,
  Loader2,
  CheckCircle2,
  BookOpen,
  Zap,
  ArrowRight
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { AiPlannerEngine } from '../../services/aiPlannerEngine';
import { Flashcard } from '../../types';

export const NotesSummarizerModal: React.FC = () => {
  const {
    isNotesSummarizerOpen,
    setIsNotesSummarizerOpen,
    courses,
    settings,
    addFlashcards,
    setActiveTab
  } = useStudySync();

  const [rawNotes, setRawNotes] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.code || 'CS201');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    summaryBullets: string[];
    keyFormulasOrTakeaways: string[];
    flashcards: Flashcard[];
  } | null>(null);

  if (!isNotesSummarizerOpen) return null;

  const handleSummarize = async () => {
    if (!rawNotes.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const data = await AiPlannerEngine.summarizeNotesAndExtractCards(
        rawNotes,
        selectedCourse,
        settings.anthropicApiKey
      );
      setResult(data);
    } catch {
      // fallback
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAllCards = () => {
    if (!result) return;
    addFlashcards(result.flashcards);
    setIsNotesSummarizerOpen(false);
    setActiveTab('flashcards');
  };

  const sampleNotes = [
    `Gauss's Law states that total electric flux out of a closed surface is equal to charge enclosed divided by permittivity. For a uniformly charged sphere of radius R, outside (r > R), field is kq/r^2. Inside (r < R), field is (k q r) / R^3 which is linear! Never forget to use symmetry arguments.`,
    `In dynamic programming, memoization is top-down recursion with a cache dictionary, while tabulation is bottom-up iterative table filling. 0/1 Knapsack has state dp[i][w] = max(dp[i-1][w], dp[i-1][w-wt[i]] + val[i]). Tabulation allows reducing space from O(N*W) to O(W) using a 1D array traversed backwards.`,
    `Eigenvalues are roots of characteristic polynomial det(A - lambda*I) = 0. A matrix is diagonalizable if and only if algebraic multiplicity equals geometric multiplicity for every eigenvalue. SVD generalizes diagonalization to non-square m x n matrices: A = U * Sigma * V^T.`
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl border border-cyan-500/40 bg-surface-900 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-surface-950/80">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-glow-teal">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-white">AI Notes Synthesizer</h3>
                <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-400 border border-cyan-500/30">
                  Condense & Extract Decks
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Paste rough lecture transcripts, slides, or chapter text to generate structured summaries & spaced flashcards.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsNotesSummarizerOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {!result && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Course Subject</label>
                <select
                  value={selectedCourse}
                  onChange={e => setSelectedCourse(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-500"
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.code}>{c.code} — {c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Paste Rough Lecture Notes or Chapter Excerpt
                </label>
                <textarea
                  rows={6}
                  value={rawNotes}
                  onChange={e => setRawNotes(e.target.value)}
                  placeholder="Paste messy notes, lecture points, textbook paragraphs..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-850 p-3.5 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500 font-sans"
                />
              </div>

              {/* Sample Notes */}
              <div>
                <p className="text-[11px] font-semibold text-slate-400 mb-1.5">Try sample note excerpts:</p>
                <div className="space-y-1.5">
                  {sampleNotes.map((sample, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setRawNotes(sample)}
                      className="w-full text-left rounded-lg border border-slate-800 bg-slate-800/60 hover:border-cyan-500/40 p-2 text-[11px] text-slate-300 line-clamp-1"
                    >
                      • {sample}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {loading && (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <Loader2 className="h-8 w-8 text-cyan-400 animate-spin" />
              <p className="text-xs font-medium text-slate-300">
                SyncBrain is condensing key takeaways and synthesizing spaced repetition cards...
              </p>
            </div>
          )}

          {result && (
            <div className="space-y-5 animate-in fade-in">
              {/* Executive Summary Bullets */}
              <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-4">
                <h4 className="text-xs font-bold text-cyan-300 mb-2 flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  <span>Executive 80/20 Takeaways</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {result.summaryBullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-bold">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Generated Flashcards Deck */}
              <div className="rounded-2xl border border-slate-800 bg-slate-850 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-amber-400" />
                    <span>Generated Spaced Recall Flashcards ({result.flashcards.length})</span>
                  </h4>
                  <span className="text-[10px] text-slate-400">SM-2 Spaced Algorithm Ready</span>
                </div>

                <div className="space-y-2.5">
                  {result.flashcards.map((card, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-700/60 bg-slate-900/80 p-3 text-xs space-y-1">
                      <p className="font-bold text-cyan-300">Q: {card.question}</p>
                      <p className="text-slate-300">A: {card.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-surface-950/90 flex items-center justify-between">
          {result ? (
            <>
              <button
                onClick={() => setResult(null)}
                className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300"
              >
                Summarize More Notes
              </button>

              <button
                onClick={handleSaveAllCards}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-glow-teal hover:brightness-110"
              >
                <Plus className="h-4 w-4" />
                <span>Save to Flashcards & Study</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsNotesSummarizerOpen(false)}
                className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300"
              >
                Cancel
              </button>

              <button
                onClick={handleSummarize}
                disabled={!rawNotes.trim() || loading}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 disabled:opacity-40"
              >
                <Sparkles className="h-4 w-4" />
                <span>Condense Notes with AI</span>
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
