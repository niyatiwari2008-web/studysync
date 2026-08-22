import React, { useState } from 'react';
import { X, Sparkles, BookOpen, Check, FileText, Loader2, ArrowRight } from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { AiPlannerEngine } from '../../services/aiPlannerEngine';
import { Topic, Course } from '../../types';

interface SyllabusImportModalProps {
  onClose: () => void;
  selectedCourseId?: string;
  targetCourseId?: string;
}

export const SyllabusImportModal: React.FC<SyllabusImportModalProps> = ({
  onClose,
  selectedCourseId,
  targetCourseId: initialTargetId
}) => {
  const { courses, addTopicsToCourse, addCourse, settings, triggerCelebration } = useStudySync();

  const [targetCourseId, setTargetCourseId] = useState<string>(
    initialTargetId || selectedCourseId || (courses[0]?.id || 'CS201')
  );
  const [syllabusInput, setSyllabusInput] = useState<string>(
    `# Course Overview & Modules
Unit 1: Foundations & Algorithmic Analysis (Big-O, Master Theorem)
Unit 2: Advanced Graph Algorithms (Tarjan's SCC, Max Flow & Min Cut)
Unit 3: Randomized Algorithms & Skip Lists (Las Vegas vs Monte Carlo)
Unit 4: NP-Completeness & Reduction Strategies (SAT, 3-SAT, Vertex Cover)`
  );
  const [isParsing, setIsParsing] = useState(false);
  const [parsedTopics, setParsedTopics] = useState<Topic[] | null>(null);

  const handleParse = async () => {
    if (!syllabusInput.trim()) return;
    setIsParsing(true);

    try {
      const activeCourse = courses.find(c => c.id === targetCourseId);
      const code = activeCourse?.code || 'CS201';
      const topics = await AiPlannerEngine.parseSyllabus(syllabusInput, code, settings.anthropicApiKey);
      setParsedTopics(topics);
    } catch (e) {
      console.error(e);
    } finally {
      setIsParsing(false);
    }
  };

  const handleApply = () => {
    if (!parsedTopics || parsedTopics.length === 0) return;
    addTopicsToCourse(targetCourseId, parsedTopics);
    triggerCelebration();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-700/80 bg-surface-900 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-surface-950/80">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-glow-teal">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">AI Syllabus Ingestion Engine</h3>
              <p className="text-xs text-slate-400">Paste syllabus text to automatically parse modules, hours & weightage</p>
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
          {/* Target Course Selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Target Course</label>
            <select
              value={targetCourseId}
              onChange={e => setTargetCourseId(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs text-white focus:border-cyan-500 outline-none"
            >
              {courses.map(c => (
                <option key={c.id} value={c.id}>
                  {c.code}: {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Raw Text Input */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-300">Paste Syllabus Outline or Markdown</label>
              <span className="text-[11px] text-slate-400">Supports text, markdown, bullet points</span>
            </div>
            <textarea
              rows={6}
              value={syllabusInput}
              onChange={e => setSyllabusInput(e.target.value)}
              placeholder="Paste course syllabus chapters, week-by-week schedule, or topic list..."
              className="w-full rounded-xl border border-slate-700 bg-slate-850 p-3 text-xs font-mono text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none resize-y"
            />
          </div>

          {/* Action Trigger */}
          <div className="flex justify-end">
            <button
              onClick={handleParse}
              disabled={isParsing || !syllabusInput.trim()}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 disabled:opacity-50 transition-all"
            >
              {isParsing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>AI Parsing Syllabus...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Parse Curriculum with AI</span>
                </>
              )}
            </button>
          </div>

          {/* Parsed Preview */}
          {parsedTopics && (
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wide">
                  Parsed Output Preview ({parsedTopics.length} Topics Extracted)
                </h4>
                <span className="text-[10px] text-cyan-400 bg-cyan-900/50 px-2 py-0.5 rounded-full border border-cyan-500/30">
                  Ready to Import
                </span>
              </div>

              <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                {parsedTopics.map((topic, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg bg-slate-900/80 p-2.5 text-xs border border-slate-800"
                  >
                    <div>
                      <span className="font-semibold text-slate-100">{topic.title}</span>
                      <span className="text-[10px] text-slate-400 ml-2">({topic.moduleName})</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-slate-400">{topic.estimatedHours}h est.</span>
                      <span className="bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">{topic.difficulty}</span>
                    </div>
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
            onClick={handleApply}
            disabled={!parsedTopics || parsedTopics.length === 0}
            className="flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 px-5 py-2 text-xs font-bold text-surface-950 shadow-glow-emerald transition-all"
          >
            <Check className="h-4 w-4" />
            <span>Apply Topics to Course</span>
          </button>
        </div>

      </div>
    </div>
  );
};
