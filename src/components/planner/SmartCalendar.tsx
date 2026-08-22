import React, { useState } from 'react';
import {
  CalendarDays,
  Sparkles,
  Plus,
  Clock,
  CheckCircle2,
  Circle,
  Play,
  Trash2,
  List,
  Grid3X3,
  Calendar,
  Share2
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { DailySchedule } from '../dashboard/DailySchedule';
import { WeeklyTimetableGrid } from './WeeklyTimetableGrid';
import { TaskCreateModal } from './TaskCreateModal';
import { QuickAddBar } from '../ai/QuickAddBar';

export const SmartCalendar: React.FC = () => {
  const { schedule, rebalanceScheduleWithAi, exportPlanToWhatsApp } = useStudySync();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Top Quick Add Bar */}
      <QuickAddBar />

      {/* View Mode Toggle Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              viewMode === 'grid'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-glow-teal'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Grid3X3 className="h-4 w-4" />
            <span>Weekly Grid View</span>
          </button>

          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              viewMode === 'list'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-glow-teal'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
            }`}
          >
            <List className="h-4 w-4" />
            <span>Today's Chronological Flow</span>
          </button>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
        >
          <Plus className="h-4 w-4" />
          <span>Add Custom Block</span>
        </button>
      </div>

      {/* Content based on view mode */}
      {viewMode === 'grid' ? (
        <WeeklyTimetableGrid />
      ) : (
        <DailySchedule onOpenNewTaskModal={() => setShowCreateModal(true)} />
      )}

      {/* Task Create Modal */}
      {showCreateModal && <TaskCreateModal onClose={() => setShowCreateModal(false)} />}
    </div>
  );
};
