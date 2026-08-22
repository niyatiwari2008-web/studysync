import React, { useState } from 'react';
import { X, Calendar, Plus, Clock, Tag } from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { ScheduleItem, TaskType, PriorityLevel, DifficultyLevel } from '../../types';

interface TaskCreateModalProps {
  onClose: () => void;
}

export const TaskCreateModal: React.FC<TaskCreateModalProps> = ({ onClose }) => {
  const { courses, addScheduleItem, triggerCelebration } = useStudySync();

  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState(courses[0]?.id || 'CS201');
  const [type, setType] = useState<TaskType>('problem_set');
  const [startTime, setStartTime] = useState('14:00');
  const [durationMinutes, setDurationMinutes] = useState(50);
  const [priority, setPriority] = useState<PriorityLevel>('medium');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const [h, m] = startTime.split(':').map(Number);
    const endTotal = h * 60 + m + durationMinutes;
    const endH = Math.floor(endTotal / 60);
    const endM = endTotal % 60;
    const pad = (n: number) => n.toString().padStart(2, '0');

    const newItem: ScheduleItem = {
      id: `task-${Date.now()}`,
      title: title.trim(),
      courseId,
      type,
      startTime,
      endTime: `${pad(endH)}:${pad(endM)}`,
      durationMinutes,
      completed: false,
      priority,
      difficulty,
      date: new Date().toISOString().split('T')[0],
      aiGenerated: false
    };

    addScheduleItem(newItem);
    triggerCelebration();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-md rounded-2xl border border-slate-700 bg-surface-900 shadow-2xl p-5 animate-in fade-in zoom-in-95">
        
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-cyan-400" />
            <h3 className="font-display text-base font-bold text-white">Create Study Schedule Block</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 mt-4">
          <div>
            <label className="text-xs text-slate-400 block mb-1">Task Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Graph Dijkstra Implementation"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Course</label>
              <select
                value={courseId}
                onChange={e => setCourseId(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
              >
                {courses.map(c => (
                  <option key={c.id} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Task Type</label>
              <select
                value={type}
                onChange={e => setType(e.target.value as TaskType)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
              >
                <option value="problem_set">Problem Set</option>
                <option value="active_recall">Active Recall</option>
                <option value="lecture">Lecture Review</option>
                <option value="reading">Reading</option>
                <option value="revision">Backlog Revision</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Start Time</label>
              <input
                type="time"
                value={startTime}
                onChange={e => setStartTime(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Duration (mins)</label>
              <input
                type="number"
                min="15"
                max="180"
                step="5"
                value={durationMinutes}
                onChange={e => setDurationMinutes(parseInt(e.target.value) || 50)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Priority</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value as PriorityLevel)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Difficulty</label>
              <select
                value={difficulty}
                onChange={e => setDifficulty(e.target.value as DifficultyLevel)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="Extreme">Extreme</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-3.5 py-2 text-xs font-medium text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-cyan-500 hover:bg-cyan-400 px-5 py-2 text-xs font-bold text-surface-950 shadow-glow-teal"
            >
              Schedule Block
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
