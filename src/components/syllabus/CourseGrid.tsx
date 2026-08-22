import React, { useState } from 'react';
import {
  BookOpen,
  Plus,
  Sparkles,
  Layers,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Flame,
  ArrowRight,
  GraduationCap,
  HelpCircle,
  FileText,
  Zap
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { Course, Topic } from '../../types';
import { TopicTreeModal } from './TopicTreeModal';
import { SyllabusImportModal } from './SyllabusImportModal';
import { NotesSummarizerModal } from './NotesSummarizerModal';

export const CourseGrid: React.FC = () => {
  const {
    courses,
    addCourse,
    setActiveTab,
    setIsNotesSummarizerOpen,
    openQuizForTopic,
    openExplainBehind
  } = useStudySync();

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showImportModal, setShowImportModal] = useState<boolean>(false);
  const [importTargetCourseId, setImportTargetCourseId] = useState<string | undefined>(undefined);

  // New course quick state
  const [showNewCourseModal, setShowNewCourseModal] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState('#06B6D4');

  const allTopics = courses.flatMap(c => c.topics);
  const masteredCount = allTopics.filter(t => t.status === 'mastered').length;
  const inProgressCount = allTopics.filter(t => t.status === 'in_progress').length;
  const backloggedCount = allTopics.filter(t => t.status === 'backlogged').length;

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim() || !newName.trim()) return;

    const newCourse: Course = {
      id: `course-${Date.now()}`,
      code: newCode.trim().toUpperCase(),
      name: newName.trim(),
      color: newColor,
      iconName: 'BookOpen',
      term: 'Spring 2026',
      instructor: 'Staff',
      targetGrade: 'A',
      credits: 4,
      topics: [
        {
          id: `topic-${Date.now()}-1`,
          courseId: newCode.trim().toUpperCase(),
          moduleName: 'Module 1: Foundations',
          title: 'Introduction & Core Principles',
          estimatedHours: 3,
          difficulty: 'Medium',
          weightagePercent: 20,
          status: 'in_progress',
          targetDate: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0]
        }
      ]
    };

    addCourse(newCourse);
    setNewCode('');
    setNewName('');
    setShowNewCourseModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/80 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <GraduationCap className="h-6 w-6 text-cyan-400" />
              <h1 className="font-display text-2xl font-extrabold text-white tracking-tight">
                Syllabus & Course Intelligence
              </h1>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              Track course coverage, radial progress gauges, and cognitive pace. AI continuously calculates milestone completion to prevent unseen backlogs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setIsNotesSummarizerOpen(true)}
              className="flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-950/30 hover:bg-cyan-900/40 px-3.5 py-2.5 text-xs font-semibold text-cyan-300 transition-colors"
            >
              <FileText className="h-4 w-4" />
              <span>Summarize Notes</span>
            </button>

            <button
              onClick={() => {
                setImportTargetCourseId(undefined);
                setShowImportModal(true);
              }}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
            >
              <Sparkles className="h-4 w-4" />
              <span>AI Paste-Parse Syllabus</span>
            </button>

            <button
              onClick={() => setShowNewCourseModal(true)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors"
            >
              <Plus className="h-4 w-4" />
              <span>New Course</span>
            </button>
          </div>
        </div>

        {/* Global Progress Metrics Strip */}
        <div className="mt-6 pt-5 border-t border-slate-800/60 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold font-mono">
              {courses.length}
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Enrolled Courses</span>
              <span className="font-bold text-white text-sm">{allTopics.length} Total Topics</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold font-mono">
              {masteredCount}
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Mastered Topics</span>
              <span className="font-bold text-emerald-400 text-sm">
                {allTopics.length > 0 ? Math.round((masteredCount / allTopics.length) * 100) : 0}% Complete
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold font-mono">
              {inProgressCount}
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">In Progress</span>
              <span className="font-bold text-indigo-300 text-sm">Active Syllabus Pace</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 font-bold font-mono">
              {backloggedCount}
            </div>
            <div>
              <span className="text-slate-400 block text-[11px]">Backlog Lag</span>
              <span className="font-bold text-rose-400 text-sm">{backloggedCount} Overdue Topics</span>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map(course => {
          const total = course.topics.length;
          const mastered = course.topics.filter(t => t.status === 'mastered').length;
          const percent = total > 0 ? Math.round((mastered / total) * 100) : 0;
          const hasBacklog = course.topics.some(t => t.status === 'backlogged');
          const urgentBacklog = course.topics.filter(t => t.status === 'backlogged');

          return (
            <div
              key={course.id}
              className="glass-card rounded-2xl p-6 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Course Top Line */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl font-mono text-sm font-extrabold text-white shadow-inner"
                      style={{ backgroundColor: course.color }}
                    >
                      {course.code.slice(0, 4)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-300">{course.code}</span>
                        <span className="text-[11px] text-slate-500">• {course.credits} Credits</span>
                        <span className="text-[11px] font-bold text-emerald-400 font-mono">Target: {course.targetGrade}</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-white leading-snug">
                        {course.name}
                      </h3>
                    </div>
                  </div>

                  {/* Radial / Donut Completion Gauge */}
                  <div className="relative flex items-center justify-center h-12 w-12 shrink-0">
                    <svg className="h-12 w-12 transform -rotate-90">
                      <circle
                        cx="24"
                        cy="24"
                        r="18"
                        stroke="#1e293b"
                        strokeWidth="3.5"
                        fill="transparent"
                      />
                      <circle
                        cx="24"
                        cy="24"
                        r="18"
                        stroke={course.color}
                        strokeWidth="3.5"
                        strokeDasharray={113}
                        strokeDashoffset={113 - (113 * percent) / 100}
                        strokeLinecap="round"
                        fill="transparent"
                        className="transition-all duration-700"
                      />
                    </svg>
                    <span className="absolute font-mono text-[10px] font-bold text-white">
                      {percent}%
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 mb-3">
                  Instructor: <span className="text-slate-300">{course.instructor}</span> • Exam Date: <span className="text-cyan-300 font-mono">{course.examDate || 'Spring Final'}</span>
                </p>

                {/* Topics Preview List */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span>Syllabus Modules ({course.topics.length} topics)</span>
                    <span>Status</span>
                  </div>

                  {course.topics.slice(0, 3).map(topic => (
                    <div
                      key={topic.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-slate-900/60 p-2.5 border border-slate-800/60 text-xs"
                    >
                      <div className="flex items-center gap-2 truncate">
                        {topic.status === 'mastered' ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        ) : topic.status === 'backlogged' ? (
                          <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />
                        ) : (
                          <Clock className="h-4 w-4 text-cyan-400 shrink-0" />
                        )}
                        <span className="truncate text-slate-200 font-medium">{topic.title}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {topic.isHighYield && (
                          <span className="rounded bg-amber-500/20 text-amber-300 px-1.5 py-0.2 text-[9px] font-bold">
                            High-Yield
                          </span>
                        )}
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            topic.status === 'mastered'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : topic.status === 'backlogged'
                              ? 'bg-rose-500/20 text-rose-400'
                              : 'bg-indigo-500/20 text-indigo-300'
                          }`}
                        >
                          {topic.status === 'mastered' ? 'Mastered' : topic.status === 'backlogged' ? 'Backlog' : 'In Progress'}
                        </span>
                      </div>
                    </div>
                  ))}

                  {course.topics.length > 3 && (
                    <p className="text-[11px] text-slate-500 text-center pt-1">
                      + {course.topics.length - 3} more topics in syllabus module tree
                    </p>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    const top = course.topics[0];
                    if (top) openQuizForTopic(top.title, course.code);
                  }}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors"
                >
                  <Zap className="h-3.5 w-3.5 text-amber-400" />
                  <span>5-Question AI Quiz</span>
                </button>

                <button
                  onClick={() => setSelectedCourse(course)}
                  className="flex items-center gap-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 px-3.5 py-1.5 text-xs font-bold text-cyan-300 transition-colors"
                >
                  <span>Manage Syllabus</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Topic Tree Modal */}
      {selectedCourse && (
        <TopicTreeModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onImportMore={() => {
            setImportTargetCourseId(selectedCourse.code);
            setShowImportModal(true);
          }}
        />
      )}

      {/* Syllabus Import Modal */}
      {showImportModal && (
        <SyllabusImportModal
          targetCourseId={importTargetCourseId}
          onClose={() => setShowImportModal(false)}
        />
      )}

      {/* Notes Summarizer Modal */}
      <NotesSummarizerModal />

      {/* Create New Course Modal */}
      {showNewCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in">
          <div className="relative w-full max-w-md rounded-3xl border border-slate-700 bg-surface-900 shadow-2xl p-6">
            <h3 className="font-display text-lg font-bold text-white mb-4">Add Enrolled Course</h3>
            <form onSubmit={handleCreateCourse} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Course Code</label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={e => setNewCode(e.target.value)}
                  placeholder="e.g. BIO101 or CS302"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs text-white outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Course Name</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  placeholder="e.g. Molecular Biology & Genetics"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Accent Color</label>
                <div className="flex gap-2">
                  {['#06B6D4', '#6366F1', '#F43F5E', '#10B981', '#F59E0B', '#8B5CF6'].map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNewColor(color)}
                      className={`h-8 w-8 rounded-full transition-transform ${newColor === color ? 'scale-125 ring-2 ring-white' : ''}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewCourseModal(false)}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110"
                >
                  Create Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
