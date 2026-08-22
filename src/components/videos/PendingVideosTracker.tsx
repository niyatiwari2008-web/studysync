import React, { useState } from 'react';
import {
  Video,
  Play,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  ExternalLink,
  Trash2,
  CalendarPlus,
  Sparkles,
  Search,
  X,
  Sliders,
  Bookmark,
  Flame
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { PendingVideo } from '../../types';

export const PendingVideosTracker: React.FC = () => {
  const {
    pendingVideos,
    addPendingVideo,
    updateVideoProgress,
    convertVideoToTimetableBlock,
    deletePendingVideo,
    courses
  } = useStudySync();

  const [activeVideoModal, setActiveVideoModal] = useState<PendingVideo | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourseFilter, setSelectedCourseFilter] = useState('ALL');

  // Form State for Adding New Video
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCourse, setNewCourse] = useState(courses[0]?.code || 'CS201');
  const [newChannel, setNewChannel] = useState('MIT OpenCourseWare');
  const [newDuration, setNewDuration] = useState(30);
  const [newPriority, setNewPriority] = useState<PendingVideo['priority']>('high');
  const [newNotes, setNewNotes] = useState('');

  const overdueVideos = pendingVideos.filter(v => v.isOverdueBacklog && v.watchedPercent < 100);
  const filteredVideos = pendingVideos.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase()) || v.channelName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourseFilter === 'ALL' || v.courseCode === selectedCourseFilter;
    return matchesSearch && matchesCourse;
  });

  const handleCreateVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const matchedCourse = courses.find(c => c.code === newCourse);
    const newVid: PendingVideo = {
      id: `pv-${Date.now()}`,
      title: newTitle.trim(),
      url: newUrl.trim() || 'https://youtube.com',
      courseId: newCourse,
      courseCode: newCourse,
      courseColor: matchedCourse?.color || '#06B6D4',
      channelName: newChannel.trim() || 'Academic Channel',
      durationMinutes: Number(newDuration) || 30,
      watchedPercent: 0,
      resumeTimestamp: '00:00',
      relevantByDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
      priority: newPriority,
      isOverdueBacklog: false,
      notes: newNotes.trim()
    };

    addPendingVideo(newVid);
    setShowAddModal(false);
    setNewTitle('');
    setNewUrl('');
    setNewNotes('');
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Video className="h-6 w-6 text-purple-400" />
              <h2 className="font-display text-2xl font-extrabold text-white tracking-tight">
                Pending Videos & Lecture Hub
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Track lecture recordings & YouTube explainers with timestamp bookmarks, auto-backlog detection, and 1-tap timetable slotting.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
          >
            <Plus className="h-4 w-4" />
            <span>Save New Video</span>
          </button>
        </div>

        {/* Overdue Alert Strip */}
        {overdueVideos.length > 0 && (
          <div className="mt-5 rounded-xl border border-rose-500/30 bg-rose-950/20 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-5 w-5 text-rose-400 shrink-0" />
              <div>
                <span className="text-xs font-bold text-rose-300">
                  {overdueVideos.length} Video{overdueVideos.length > 1 ? 's' : ''} Past 'Relevant-By' Syllabus Date!
                </span>
                <p className="text-[11px] text-slate-400">
                  These videos contain concepts needed for upcoming exams or assignments.
                </p>
              </div>
            </div>

            <button
              onClick={() => convertVideoToTimetableBlock(overdueVideos[0].id)}
              className="flex items-center gap-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 px-3 py-1.5 text-xs font-bold text-rose-200 transition-colors shrink-0"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              <span>Slot '{overdueVideos[0].courseCode}' into Today's Timetable</span>
            </button>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="mt-5 flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-800/60">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search saved videos by title or channel..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900/60 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-purple-500"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto">
            <button
              onClick={() => setSelectedCourseFilter('ALL')}
              className={`rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                selectedCourseFilter === 'ALL'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                  : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              All Courses ({pendingVideos.length})
            </button>
            {courses.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedCourseFilter(c.code)}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                  selectedCourseFilter === c.code
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {c.code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredVideos.map(video => {
          const isCompleted = video.watchedPercent >= 100;

          return (
            <div
              key={video.id}
              className={`glass-card rounded-2xl p-5 border transition-all relative overflow-hidden group ${
                isCompleted
                  ? 'border-emerald-500/20 bg-slate-900/30'
                  : video.isOverdueBacklog
                  ? 'border-rose-500/30 bg-rose-950/10'
                  : 'border-slate-800/80 hover:border-purple-500/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 text-[10px] font-mono font-bold"
                    style={{ backgroundColor: `${video.courseColor}20`, color: video.courseColor, borderColor: `${video.courseColor}40` }}
                  >
                    {video.courseCode}
                  </span>

                  <span className="text-[11px] text-slate-400 font-medium">
                    {video.channelName}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {video.isOverdueBacklog && !isCompleted && (
                    <span className="rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 text-[10px] font-bold">
                      Overdue Backlog
                    </span>
                  )}
                  {isCompleted && (
                    <span className="rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold">
                      Completed ✅
                    </span>
                  )}
                </div>
              </div>

              <h3 className="font-display text-sm font-bold text-white mb-2 leading-snug">
                {video.title}
              </h3>

              {video.notes && (
                <p className="text-xs text-slate-400 mb-3 italic line-clamp-2">
                  "{video.notes}"
                </p>
              )}

              {/* Watch Progress Slider / Bar */}
              <div className="space-y-1.5 my-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Watched: {video.watchedPercent}%</span>
                  <span>Resume Point: <strong className="text-cyan-300 font-mono">{video.resumeTimestamp}</strong> / {video.durationMinutes}m</span>
                </div>

                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isCompleted ? 'bg-emerald-400' : 'bg-gradient-to-r from-purple-500 to-cyan-400'
                    }`}
                    style={{ width: `${video.watchedPercent}%` }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveVideoModal(video)}
                    className="flex items-center gap-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 px-3 py-1.5 text-xs font-bold text-purple-200 transition-colors"
                  >
                    <Play className="h-3.5 w-3.5 fill-purple-200" />
                    <span>{isCompleted ? 'Review' : 'Play & Track'}</span>
                  </button>

                  <a
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                    title="Open in YouTube"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  {!isCompleted && (
                    <button
                      onClick={() => convertVideoToTimetableBlock(video.id)}
                      className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors"
                      title="Add to today's timetable grid"
                    >
                      <CalendarPlus className="h-3.5 w-3.5 text-cyan-400" />
                      <span>Slot in Plan</span>
                    </button>
                  )}

                  <button
                    onClick={() => deletePendingVideo(video.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 transition-colors"
                    title="Remove Video"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Video Player / Timestamp Tracker Modal */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in">
          <div className="relative w-full max-w-2xl rounded-3xl border border-purple-500/40 bg-surface-900 shadow-2xl p-6 overflow-hidden">
            
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
                  {activeVideoModal.courseCode} • {activeVideoModal.channelName}
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {activeVideoModal.title}
                </h3>
              </div>

              <button
                onClick={() => setActiveVideoModal(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Embedded Player Simulator Frame */}
            <div className="relative aspect-video rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center overflow-hidden group">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-glow-teal group-hover:scale-110 transition-transform cursor-pointer">
                <Play className="h-8 w-8 fill-purple-300 ml-1" />
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Playing: {activeVideoModal.url}
              </p>
              <span className="mt-1 font-mono text-xs text-cyan-400 font-bold">
                Current Bookmark: {activeVideoModal.resumeTimestamp} / {activeVideoModal.durationMinutes}:00
              </span>
            </div>

            {/* Interactive Progress Slider */}
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>Update Watch Progress:</span>
                <span className="text-purple-400 font-bold">{activeVideoModal.watchedPercent}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={activeVideoModal.watchedPercent}
                onChange={e => {
                  const val = Number(e.target.value);
                  const totalSecs = (activeVideoModal.durationMinutes * 60) * (val / 100);
                  const mins = Math.floor(totalSecs / 60).toString().padStart(2, '0');
                  const secs = Math.floor(totalSecs % 60).toString().padStart(2, '0');
                  const newTimestamp = `${mins}:${secs}`;
                  
                  updateVideoProgress(activeVideoModal.id, val, newTimestamp);
                  setActiveVideoModal(prev => prev ? { ...prev, watchedPercent: val, resumeTimestamp: newTimestamp } : null);
                }}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            {/* Quick Actions in Modal */}
            <div className="mt-5 flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                onClick={() => {
                  updateVideoProgress(activeVideoModal.id, 100, `${activeVideoModal.durationMinutes}:00`);
                  setActiveVideoModal(null);
                }}
                className="flex items-center gap-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 px-4 py-2 text-xs font-bold text-emerald-300 transition-colors"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Mark 100% Watched</span>
              </button>

              <button
                onClick={() => {
                  convertVideoToTimetableBlock(activeVideoModal.id);
                  setActiveVideoModal(null);
                }}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 transition-all"
              >
                <CalendarPlus className="h-4 w-4" />
                <span>Slot into Timetable</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Add New Video Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-700 bg-surface-900 shadow-2xl p-6">
            
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-white">Save Video / Lecture Link</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateVideo} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Video Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Essence of Linear Algebra: SVD Decomposition"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs text-white outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Course</label>
                  <select
                    value={newCourse}
                    onChange={e => setNewCourse(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs text-white outline-none focus:border-purple-500"
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.code}>{c.code} — {c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Channel / Speaker</label>
                  <input
                    type="text"
                    value={newChannel}
                    onChange={e => setNewChannel(e.target.value)}
                    placeholder="e.g. 3Blue1Brown, MIT OCW"
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs text-white outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Duration (mins)</label>
                  <input
                    type="number"
                    min="5"
                    max="180"
                    value={newDuration}
                    onChange={e => setNewDuration(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs text-white outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Priority</label>
                  <select
                    value={newPriority}
                    onChange={e => setNewPriority(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs text-white outline-none focus:border-purple-500"
                  >
                    <option value="urgent">🚨 Urgent (Backlog Critical)</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">URL (YouTube / Drive)</label>
                <input
                  type="url"
                  value={newUrl}
                  onChange={e => setNewUrl(e.target.value)}
                  placeholder="https://youtube.com/watch?v=..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs text-white outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Notes / Why Watch</label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={e => setNewNotes(e.target.value)}
                  placeholder="e.g. Watch before solving homework 4 induction problem set"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/80 p-3 text-xs text-white outline-none focus:border-purple-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110"
                >
                  Save Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
