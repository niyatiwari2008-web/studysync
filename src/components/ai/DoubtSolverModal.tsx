import React, { useState } from 'react';
import {
  Brain,
  X,
  Sparkles,
  UploadCloud,
  FileCode,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Plus,
  Loader2,
  HelpCircle,
  Eye,
  EyeOff
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { AiPlannerEngine } from '../../services/aiPlannerEngine';
import { DoubtSolution } from '../../types';

export const DoubtSolverModal: React.FC = () => {
  const { isDoubtSolverOpen, setIsDoubtSolverOpen, courses, settings, addFlashcards, addScheduleItem } = useStudySync();
  const [problemText, setProblemText] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(courses[0]?.code || 'CS201');
  const [isSolving, setIsSolving] = useState(false);
  const [solution, setSolution] = useState<DoubtSolution | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [uploadedImageMock, setUploadedImageMock] = useState<string | null>(null);

  if (!isDoubtSolverOpen) return null;

  const handleSolve = async () => {
    if (!problemText.trim() && !uploadedImageMock) return;
    setIsSolving(true);
    setSolution(null);
    setShowAnswer(false);

    try {
      const res = await AiPlannerEngine.solveDoubtConceptually(
        problemText || 'Problem from uploaded diagram: Induction loop with changing magnetic field',
        selectedCourse,
        settings.anthropicApiKey
      );
      setSolution(res);
    } catch {
      // fallback
    } finally {
      setIsSolving(false);
    }
  };

  const handleCreateFlashcard = () => {
    if (!solution) return;
    addFlashcards([
      {
        id: `fc-doubt-${Date.now()}`,
        courseId: selectedCourse,
        courseCode: selectedCourse,
        topicId: solution.topicTitle,
        topicTitle: solution.topicTitle,
        question: solution.practiceCheck.question,
        answer: solution.practiceCheck.answer,
        interval: 1,
        repetition: 0,
        easeFactor: 2.5,
        nextReviewDate: new Date().toISOString().split('T')[0],
        status: 'new'
      }
    ]);
    setIsDoubtSolverOpen(false);
  };

  const handleSampleDoubt = (text: string, course: string) => {
    setProblemText(text);
    setSelectedCourse(course);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-in fade-in">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl border border-slate-700/80 bg-surface-900 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-surface-950/80">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-glow-teal">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-white">AI Conceptual Doubt-Solver</h3>
                <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-400 border border-cyan-500/30">
                  Concept First • Not Just Answers
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Breaks down core principles, invariants, and pitfalls so you learn how to solve it yourself.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsDoubtSolverOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* Input Form Area */}
          {!solution && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Course Subject
                </label>
                <select
                  value={selectedCourse}
                  onChange={e => setSelectedCourse(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2.5 text-xs text-white outline-none focus:border-cyan-500"
                >
                  {courses.map(c => (
                    <option key={c.id} value={c.code}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Paste Problem Text, Code Snippet, or Question
                </label>
                <textarea
                  rows={4}
                  value={problemText}
                  onChange={e => setProblemText(e.target.value)}
                  placeholder="e.g. 'Why does Dijkstra fail with negative weights?' or 'A square loop of wire with side length a moves into a magnetic field B at speed v...'"
                  className="w-full rounded-xl border border-slate-700 bg-slate-850 p-3.5 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-500 font-sans"
                />
              </div>

              {/* Photo Upload Simulator */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Or Upload Problem Screenshot / Diagram
                </label>
                <div
                  onClick={() => {
                    setUploadedImageMock('diagram_sample_flux.png');
                    if (!problemText) {
                      setProblemText('Induced EMF in a rectangular wire loop passing through a perpendicular non-uniform B-field.');
                    }
                  }}
                  className={`flex flex-col items-center justify-center p-4 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
                    uploadedImageMock
                      ? 'border-cyan-500/60 bg-cyan-950/20 text-cyan-300'
                      : 'border-slate-700 hover:border-slate-600 bg-slate-850/50 text-slate-400'
                  }`}
                >
                  <UploadCloud className="h-6 w-6 mb-1 text-cyan-400" />
                  <span className="text-xs font-medium">
                    {uploadedImageMock ? `Attached: ${uploadedImageMock} ✅` : 'Click to attach problem photo or diagram screenshot'}
                  </span>
                </div>
              </div>

              {/* Sample Doubts Quick Chips */}
              <div>
                <p className="text-[11px] font-semibold text-slate-400 mb-2">Try quick samples:</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleSampleDoubt('How does the negative sign in Lenz Law relate to energy conservation?', 'PHYS150')}
                    className="rounded-lg border border-slate-800 bg-slate-800/60 hover:border-cyan-500/40 px-2.5 py-1.5 text-[11px] text-slate-300 text-left"
                  >
                    ⚡ Lenz Law & Energy Conservation (PHYS150)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSampleDoubt('When do algebraic and geometric multiplicities of eigenvalues differ?', 'MATH240')}
                    className="rounded-lg border border-slate-800 bg-slate-800/60 hover:border-cyan-500/40 px-2.5 py-1.5 text-[11px] text-slate-300 text-left"
                  >
                    📐 Eigenvalues Multiplicities (MATH240)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSampleDoubt('Why is tabulation preferred over memoization when space optimization is needed in DP?', 'CS201')}
                    className="rounded-lg border border-slate-800 bg-slate-800/60 hover:border-cyan-500/40 px-2.5 py-1.5 text-[11px] text-slate-300 text-left"
                  >
                    💻 DP Tabulation vs Memoization (CS201)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isSolving && (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <Loader2 className="h-8 w-8 text-cyan-400 animate-spin" />
              <p className="text-xs font-medium text-slate-300">
                SyncBrain is deconstructing the underlying mathematical & logical concepts...
              </p>
            </div>
          )}

          {/* Solution Display */}
          {solution && (
            <div className="space-y-5 animate-in fade-in">
              {/* Core Concept Card */}
              <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/20 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-300 mb-1.5">
                  <Lightbulb className="h-4 w-4 text-cyan-400" />
                  <span>The Core Invariant / Principle</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {solution.coreConcept}
                </p>
              </div>

              {/* Step by Step Intuition */}
              <div className="rounded-2xl border border-slate-800 bg-slate-850 p-4">
                <h4 className="text-xs font-bold text-white mb-3">
                  💡 Step-by-Step Mental Model
                </h4>
                <div className="space-y-2.5">
                  {solution.stepByStepIntuition.map((step, idx) => (
                    <div key={idx} className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800/60">
                      {step}
                    </div>
                  ))}
                </div>
              </div>

              {/* Pitfalls to Avoid */}
              <div className="rounded-2xl border border-rose-500/20 bg-rose-950/20 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-300 mb-2">
                  <AlertTriangle className="h-4 w-4 text-rose-400" />
                  <span>Common Traps Students Fall Into</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc list-inside">
                  {solution.commonPitfalls.map((pit, i) => (
                    <li key={i}>{pit}</li>
                  ))}
                </ul>
              </div>

              {/* Sanity Check Question */}
              <div className="rounded-2xl border border-indigo-500/30 bg-indigo-950/20 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                    <HelpCircle className="h-4 w-4" />
                    Quick Sanity Check (Test Your Understanding)
                  </span>
                  <button
                    onClick={() => setShowAnswer(!showAnswer)}
                    className="flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300"
                  >
                    {showAnswer ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    <span>{showAnswer ? 'Hide Answer' : 'Reveal Answer'}</span>
                  </button>
                </div>
                <p className="text-xs font-medium text-white mb-1.5">
                  {solution.practiceCheck.question}
                </p>
                <p className="text-[11px] text-slate-400 italic mb-2">
                  Hint: {solution.practiceCheck.hint}
                </p>
                {showAnswer && (
                  <div className="mt-2 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-emerald-300 font-medium">
                    ✅ {solution.practiceCheck.answer}
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-surface-950/90 flex items-center justify-between gap-3">
          {solution ? (
            <>
              <button
                onClick={() => setSolution(null)}
                className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition-colors"
              >
                Ask Another Doubt
              </button>

              <button
                onClick={handleCreateFlashcard}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 transition-all"
              >
                <Plus className="h-4 w-4" />
                <span>Save Concept to Flashcards</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsDoubtSolverOpen(false)}
                className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>

              <button
                onClick={handleSolve}
                disabled={(!problemText.trim() && !uploadedImageMock) || isSolving}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 disabled:opacity-40 transition-all"
              >
                <Sparkles className="h-4 w-4" />
                <span>Solve Conceptually with AI</span>
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
