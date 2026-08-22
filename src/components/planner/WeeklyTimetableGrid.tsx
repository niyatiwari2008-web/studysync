import React, { useState } from 'react';
import {
  CalendarDays,
  Clock,
  Sparkles,
  CheckCircle2,
  Circle,
  AlertOctagon,
  RotateCcw,
  Download,
  Share2,
  Calendar,
  Layers,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Play
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { ScheduleItem } from '../../types';

export const WeeklyTimetableGrid: React.FC = () => {
  const {
    schedule,
    toggleScheduleItemComplete,
    rescheduleMissedSlot,
    reorderScheduleSlots,
    rebalanceScheduleWithAi,
    startFocusTimer,
    setActiveTab,
    exportPlanToWhatsApp
  } = useStudySync();

  const [selectedDayOffset, setSelectedDayOffset] = useState(0);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const todayDate = new Date();

  // Export to .ics calendar file
  const handleExportIcs = () => {
    let icsContent = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//StudySync//AI Academic Planner//EN\r\nCALSCALE:GREGORIAN\r\n";
    const dateStr = todayDate.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    schedule.forEach(item => {
      const startClean = item.startTime.replace(':', '') + '00';
      const endClean = item.endTime.replace(':', '') + '00';
      const todayFormatted = todayDate.toISOString().slice(0, 10).replace(/-/g, '');

      icsContent += `BEGIN:VEVENT\r\nUID:${item.id}@studysync.ai\r\nDTSTAMP:${dateStr}\r\nDTSTART:${todayFormatted}T${startClean}\r\nDTEND:${todayFormatted}T${endClean}\r\nSUMMARY:${item.title}\r\nDESCRIPTION:${item.aiReasoning || 'StudySync Timetable Session'}\r\nEND:VEVENT\r\n`;
    });

    icsContent += "END:VCALENDAR\r\n";

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `StudySync_Schedule_${todayDate.toISOString().slice(0, 10)}.ics`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const getTaskTypeBadge = (type: ScheduleItem['type']) => {
    switch (type) {
      case 'lecture':
        return { label: 'Class / Lecture', bg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' };
      case 'revision':
        return { label: '⚡ Backlog Catch-up', bg: 'bg-rose-500/20 text-rose-300 border-rose-500/30' };
      case 'video_block':
        return { label: '🎥 Video Concept', bg: 'bg-purple-500/20 text-purple-300 border-purple-500/30' };
      case 'problem_set':
        return { label: '📝 Problem Set', bg: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' };
      case 'active_recall':
        return { label: '🧠 Active Recall', bg: 'bg-amber-500/20 text-amber-300 border-amber-500/30' };
      default:
        return { label: 'Study Block', bg: 'bg-slate-700 text-slate-300 border-slate-600' };
    }
  };

  const handleDragStart = (idx: number) => {
    setDraggedIndex(idx);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetIdx: number) => {
    if (draggedIndex !== null && draggedIndex !== targetIdx) {
      reorderScheduleSlots(draggedIndex, targetIdx);
    }
    setDraggedIndex(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Top Header Controls */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <CalendarDays className="h-6 w-6 text-cyan-400" />
              <h2 className="font-display text-2xl font-extrabold text-white tracking-tight">
                Weekly AI Timetable Grid
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Autonomous time blocking with live current slot indicators, drag-to-reschedule, and one-tap missed slot recovery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={rebalanceScheduleWithAi}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
            >
              <Sparkles className="h-4 w-4" />
              <span>AI Rebalance Grid</span>
            </button>

            <button
              onClick={handleExportIcs}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors"
              title="Export to Apple / Google / Outlook Calendar"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              <span>Export .ICS</span>
            </button>

            <button
              onClick={exportPlanToWhatsApp}
              className="flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-950/30 hover:bg-emerald-900/40 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors"
              title="Share formatted plan via WhatsApp"
            >
              <Share2 className="h-4 w-4" />
              <span>Share WhatsApp</span>
            </button>
          </div>
        </div>

        {/* 7-Day Week Strip */}
        <div className="mt-5 flex gap-2 overflow-x-auto pb-1 pt-4 border-t border-slate-800/60">
          {[0, 1, 2, 3, 4, 5, 6].map(offset => {
            const date = new Date(todayDate.getTime() + offset * 86400000);
            const isSelected = selectedDayOffset === offset;
            const dayName = offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short' });
            const dateNumber = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

            return (
              <button
                key={offset}
                onClick={() => setSelectedDayOffset(offset)}
                className={`flex-1 min-w-[110px] p-3 rounded-xl border text-center transition-all ${
                  isSelected
                    ? 'border-cyan-500/60 bg-cyan-950/40 text-white shadow-glow-teal scale-[1.02]'
                    : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span className="block text-xs font-bold">{dayName}</span>
                <span className="block text-[11px] font-mono text-slate-400 mt-0.5">{dateNumber}</span>
                {offset === 0 && (
                  <span className="mt-1.5 inline-block text-[9px] font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded-full border border-cyan-500/30">
                    {schedule.filter(s => s.completed).length}/{schedule.length} Done
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Time Blocks List with Drag Reordering */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-2 text-xs font-semibold text-slate-400">
          <span>TIME & SESSION</span>
          <span className="hidden sm:inline">DRAG HANDLE • ACTIONS</span>
        </div>

        {schedule.map((item, idx) => {
          const badge = getTaskTypeBadge(item.type);
          const isCurrentSlot = idx === 2 && !item.completed; // Live slot indicator simulation

          return (
            <div
              key={item.id}
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(idx)}
              className={`group relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border p-4 backdrop-blur-xl transition-all ${
                item.completed
                  ? 'border-slate-800/60 bg-slate-900/30 opacity-75'
                  : isCurrentSlot
                  ? 'border-cyan-500/80 bg-gradient-to-r from-cyan-950/50 to-slate-900/80 shadow-glow-teal ring-1 ring-cyan-500/50'
                  : item.isMissed
                  ? 'border-rose-500/50 bg-rose-950/20'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              {/* Live Glowing Pill if current slot */}
              {isCurrentSlot && (
                <div className="absolute -top-2.5 left-6 flex items-center gap-1.5 rounded-full bg-cyan-500 px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-surface-950 shadow-glow-teal">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                  <span>Current Active Time Slot</span>
                </div>
              )}

              {/* Left Column: Checkbox, Time, Title, Reason */}
              <div className="flex items-start gap-3.5">
                <button
                  onClick={() => toggleScheduleItemComplete(item.id)}
                  className="mt-0.5 text-slate-500 hover:text-cyan-400 transition-colors"
                >
                  {item.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 fill-emerald-400/20" />
                  ) : (
                    <Circle className="h-5 w-5" />
                  )}
                </button>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="flex items-center gap-1 text-xs font-mono font-bold text-slate-300">
                      <Clock className="h-3.5 w-3.5 text-cyan-400" />
                      {item.startTime} - {item.endTime} ({item.durationMinutes}m)
                    </span>

                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${badge.bg}`}>
                      {badge.label}
                    </span>

                    {item.courseId && (
                      <span className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono text-slate-300 border border-slate-700">
                        {item.courseId}
                      </span>
                    )}

                    {item.isMissed && (
                      <span className="rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-0.5 text-[10px] font-bold animate-pulse">
                        ⚠️ Missed Slot
                      </span>
                    )}
                  </div>

                  <h3 className={`text-sm font-semibold ${item.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                    {item.title}
                  </h3>

                  {item.aiReasoning && (
                    <p className="mt-1 text-[11px] text-slate-400 italic">
                      ✨ AI: {item.aiReasoning}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column: Actions */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                {item.isMissed && (
                  <button
                    onClick={() => rescheduleMissedSlot(item.id)}
                    className="flex items-center gap-1 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-200 transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>1-Tap Reschedule</span>
                  </button>
                )}

                {!item.completed && (
                  <button
                    onClick={() => {
                      startFocusTimer(item.title, item.durationMinutes);
                      setActiveTab('focus');
                    }}
                    className="flex items-center gap-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 px-3 py-1.5 text-xs font-semibold text-cyan-300 transition-colors"
                  >
                    <Play className="h-3.5 w-3.5 fill-cyan-300" />
                    <span>Focus</span>
                  </button>
                )}

                <div 
                  className="cursor-grab active:cursor-grabbing p-1.5 text-slate-500 hover:text-slate-300"
                  title="Drag to reschedule slot"
                >
                  <GripVertical className="h-4 w-4" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
