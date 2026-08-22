import React, { useState } from 'react';
import {
  X,
  BookOpen,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Sparkles,
  Plus,
  ArrowRight,
  Layers
} from 'lucide-react';
import { Course, Topic, TopicStatus } from '../../types';
import { useStudySync } from '../../context/StudySyncContext';

interface TopicTreeModalProps {
  course: Course;
  onClose: () => void;
  onOpenFlashcardsForTopic?: (topic: Topic) => void;
  onImportMore?: () => void;
}

export const TopicTreeModal: React.FC<TopicTreeModalProps> = ({
  course,
  onClose,
  onOpenFlashcardsForTopic,
  onImportMore
}) => {
  const { updateTopicStatus, addTopicsToCourse } = useStudySync();
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicModule, setNewTopicModule] = useState('Unit 1');
  const [showAddForm, setShowAddForm] = useState(false);

  // Group topics by module
  const moduleMap: Record<string, Topic[]> = {};
  course.topics.forEach(t => {
    const mod = t.moduleName || 'General Topics';
    if (!moduleMap[mod]) moduleMap[mod] = [];
    moduleMap[mod].push(t);
  });

  const getStatusPill = (status: TopicStatus, courseId: string, topicId: string) => {
    switch (status) {
      case 'mastered':
        return (
          <button
            onClick={() => updateTopicStatus(courseId, topicId, 'in_progress')}
            className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30 transition-colors"
            title="Click to cycle status"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Mastered</span>
          </button>
        );
      case 'in_progress':
        return (
          <button
            onClick={() => updateTopicStatus(courseId, topicId, 'mastered')}
            className="flex items-center gap-1 rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-xs font-semibold text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/30 transition-colors"
            title="Click to mark Mastered"
          >
            <Clock className="h-3.5 w-3.5 animate-spin" />
            <span>In Progress</span>
          </button>
        );
      case 'backlogged':
        return (
          <button
            onClick={() => updateTopicStatus(courseId, topicId, 'in_progress')}
            className="flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-0.5 text-xs font-semibold text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 transition-colors"
            title="Click to cycle status"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Backlogged</span>
          </button>
        );
      default:
        return (
          <button
            onClick={() => updateTopicStatus(courseId, topicId, 'in_progress')}
            className="flex items-center gap-1 rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-400 border border-slate-700 hover:text-white transition-colors"
            title="Click to start"
          >
            <span>Not Started</span>
          </button>
        );
    }
  };

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopicTitle.trim()) return;

    const newTopic: Topic = {
      id: `topic-${Date.now()}`,
      courseId: course.id,
      moduleName: newTopicModule,
      title: newTopicTitle.trim(),
      estimatedHours: 3.5,
      difficulty: 'Medium',
      weightagePercent: 12,
      status: 'not_started',
      targetDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
    };

    addTopicsToCourse(course.id, [newTopic]);
    setNewTopicTitle('');
    setShowAddForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl border border-slate-700/80 bg-surface-900 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-surface-950/80">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-white shadow-md"
              style={{ backgroundColor: course.color }}
            >
              {course.code.slice(0, 2)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-white">{course.code}: {course.name}</h3>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {course.credits} Credits • {course.term}
                </span>
              </div>
              <p className="text-xs text-slate-400">Instructor: {course.instructor} • Target: {course.targetGrade}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {Object.entries(moduleMap).map(([moduleName, topics]) => (
            <div key={moduleName} className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Layers className="h-4 w-4 text-cyan-400" />
                <h4 className="font-semibold text-sm text-slate-200">{moduleName}</h4>
                <span className="text-xs text-slate-500 ml-auto">{topics.length} topics</span>
              </div>

              <div className="space-y-2.5">
                {topics.map(topic => (
                  <div
                    key={topic.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-lg border border-slate-800/60 bg-slate-850/60 p-3 hover:border-slate-700 transition-colors"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-slate-100">{topic.title}</span>
                        <span className="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                          {topic.difficulty}
                        </span>
                        <span className="text-[10px] text-cyan-400 bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-500/20">
                          {topic.weightagePercent}% Exam Weight
                        </span>
                      </div>
                      {topic.notes && (
                        <p className="text-[11px] text-amber-300/90 italic">{topic.notes}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      {onOpenFlashcardsForTopic && (
                        <button
                          onClick={() => onOpenFlashcardsForTopic(topic)}
                          className="flex items-center gap-1 text-[11px] font-medium text-purple-300 hover:text-purple-200 bg-purple-950/40 hover:bg-purple-900/50 border border-purple-500/30 px-2 py-1 rounded-md transition-colors"
                          title="Generate or view flashcards for this topic"
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>Cards</span>
                        </button>
                      )}

                      {getStatusPill(topic.status, course.id, topic.id)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Add New Topic Form */}
          {showAddForm ? (
            <form onSubmit={handleCreateTopic} className="rounded-xl border border-cyan-500/30 bg-slate-900/70 p-4 space-y-3">
              <h5 className="text-xs font-bold uppercase text-cyan-400">Add New Topic</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Module / Unit</label>
                  <input
                    type="text"
                    value={newTopicModule}
                    onChange={e => setNewTopicModule(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-white focus:border-cyan-500 outline-none"
                    placeholder="e.g. Unit 3: Dynamic Programming"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Topic Title</label>
                  <input
                    type="text"
                    value={newTopicTitle}
                    onChange={e => setNewTopicTitle(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs text-white focus:border-cyan-500 outline-none"
                    placeholder="e.g. Memoization Patterns"
                    autoFocus
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-cyan-500 hover:bg-cyan-400 px-4 py-1.5 text-xs font-semibold text-surface-950 shadow-glow-teal"
                >
                  Add Topic
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setShowAddForm(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-700 py-3 text-xs font-medium text-slate-400 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>Add New Topic to {course.code}</span>
            </button>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between p-4 border-t border-slate-800 bg-surface-950/80 text-xs text-slate-400">
          <span>Tip: Click on status badges to cycle status between Not Started, In Progress, Mastered, or Backlogged.</span>
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-white transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
