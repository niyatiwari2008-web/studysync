import React, { useState } from 'react';
import { X, Sparkles, Plus, Loader2, Check, BookOpen } from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { AiPlannerEngine } from '../../services/aiPlannerEngine';
import { Flashcard } from '../../types';

interface CardGeneratorModalProps {
  onClose: () => void;
}

export const CardGeneratorModal: React.FC<CardGeneratorModalProps> = ({ onClose }) => {
  const { courses, addFlashcards, settings, triggerCelebration } = useStudySync();

  const [selectedCourseCode, setSelectedCourseCode] = useState(courses[0]?.code || 'CS201');
  const [topicInput, setTopicInput] = useState('Dynamic Programming Memoization');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCards, setGeneratedCards] = useState<Flashcard[] | null>(null);

  const handleGenerate = async () => {
    if (!topicInput.trim()) return;
    setIsGenerating(true);

    try {
      const cards = await AiPlannerEngine.generateFlashcards(
        selectedCourseCode,
        topicInput.trim(),
        settings.anthropicApiKey
      );
      setGeneratedCards(cards);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveCards = () => {
    if (!generatedCards || generatedCards.length === 0) return;
    addFlashcards(generatedCards);
    triggerCelebration();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-700 bg-surface-900 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-surface-950/80">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 text-white shadow-glow-indigo">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">AI Active Recall Generator</h3>
              <p className="text-xs text-slate-400">Generate high-yield conceptual flashcards from your syllabus</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Course</label>
              <select
                value={selectedCourseCode}
                onChange={e => setSelectedCourseCode(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs text-white focus:border-cyan-500 outline-none"
              >
                {courses.map(c => (
                  <option key={c.id} value={c.code}>
                    {c.code}: {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Topic / Chapter</label>
              <input
                type="text"
                value={topicInput}
                onChange={e => setTopicInput(e.target.value)}
                placeholder="e.g. Dijkstra Shortest Paths, Eigenvalues"
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs text-white focus:border-cyan-500 outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !topicInput.trim()}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-glow-indigo hover:brightness-110 disabled:opacity-50 transition-all"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Generating High-Yield Cards...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Generate 4 Flashcards</span>
                </>
              )}
            </button>
          </div>

          {/* Cards Preview */}
          {generatedCards && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase text-purple-300">Generated Cards Preview</h4>
              <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                {generatedCards.map((c, i) => (
                  <div key={i} className="rounded-xl border border-slate-800 bg-slate-850 p-3 text-xs space-y-1.5">
                    <p className="font-semibold text-white">Q: {c.question}</p>
                    <p className="text-slate-300">A: {c.answer}</p>
                    {c.codeSnippet && (
                      <pre className="p-2 rounded bg-slate-900 text-cyan-300 font-mono text-[10px] overflow-x-auto">
                        {c.codeSnippet}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-slate-800 bg-surface-950/80">
          <button
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
          >
            Cancel
          </button>

          <button
            onClick={handleSaveCards}
            disabled={!generatedCards || generatedCards.length === 0}
            className="flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 px-5 py-2 text-xs font-bold text-surface-950 shadow-glow-emerald transition-all"
          >
            <Check className="h-4 w-4" />
            <span>Add Cards to Active Deck</span>
          </button>
        </div>

      </div>
    </div>
  );
};
