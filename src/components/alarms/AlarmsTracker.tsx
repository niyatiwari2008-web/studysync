import React, { useState } from 'react';
import {
  Bell,
  Clock,
  Sparkles,
  Check,
  AlertTriangle,
  RotateCcw,
  Share2,
  Printer,
  Plus,
  Trash2,
  CheckCircle2,
  Smartphone,
  Calendar,
  X
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';
import { SmartAlarm } from '../../types';

export const AlarmsTracker: React.FC = () => {
  const {
    smartAlarms,
    toggleAlarm,
    shiftAlarmTime,
    addSmartAlarm,
    deleteSmartAlarm,
    settings,
    updateSettings,
    schedule,
    backlog,
    exportPlanToWhatsApp,
    printDailyPlan
  } = useStudySync();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('09:00');
  const [newType, setNewType] = useState<SmartAlarm['type']>('timetable_sync');

  const handleCreateAlarm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const alarm: SmartAlarm = {
      id: `alm-${Date.now()}`,
      title: newTitle.trim(),
      time: newTime,
      active: true,
      snoozeCount: 0,
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      type: newType
    };

    addSmartAlarm(alarm);
    setShowAddModal(false);
    setNewTitle('');
  };

  const getAlarmTypeBadge = (type: SmartAlarm['type']) => {
    switch (type) {
      case 'daily_digest':
        return { label: 'Consolidated Daily Digest', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' };
      case 'timetable_sync':
        return { label: 'Timetable Block Sync', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' };
      case 'recovery_sprint':
        return { label: '⚡ Backlog Recovery Sprint', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' };
      case 'focus_reminder':
        return { label: 'Flow State Reminder', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' };
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      
      {/* Top Banner */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Bell className="h-6 w-6 text-amber-400" />
              <h2 className="font-display text-2xl font-extrabold text-white tracking-tight">
                Smart Alarms & Adaptive Notifications
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Circadian reminders tied directly to timetable blocks with automatic snooze-pattern shifting and daily digests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-surface-950 shadow-glow-teal hover:brightness-110 active:scale-95 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>Create Smart Alarm</span>
            </button>

            <button
              onClick={exportPlanToWhatsApp}
              className="flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-950/30 hover:bg-emerald-900/40 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors"
            >
              <Smartphone className="h-4 w-4 text-emerald-400" />
              <span>Export to WhatsApp</span>
            </button>

            <button
              onClick={() => setShowPrintModal(true)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors"
            >
              <Printer className="h-4 w-4 text-cyan-400" />
              <span>Printable Checklist</span>
            </button>
          </div>
        </div>

        {/* Consolidated Daily Digest Settings Banner */}
        <div className="mt-5 rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-cyan-200">
                Single Consolidated Daily Digest (Anti-Notification Fatigue)
              </span>
              <p className="text-[11px] text-slate-400">
                Instead of scattered pings, receive your full daily timetable and backlog triage in one morning briefing.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-semibold text-slate-300">Briefing Time:</span>
            <input
              type="time"
              value={settings.dailyDigestTime || '08:15'}
              onChange={e => updateSettings({ dailyDigestTime: e.target.value })}
              className="rounded-lg border border-cyan-500/40 bg-slate-900 px-2.5 py-1 text-xs font-mono font-bold text-cyan-300 outline-none"
            />
          </div>
        </div>
      </div>

      {/* Alarms List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {smartAlarms.map(alarm => {
          const badge = getAlarmTypeBadge(alarm.type);

          return (
            <div
              key={alarm.id}
              className={`glass-card rounded-2xl p-5 border transition-all ${
                alarm.active
                  ? alarm.adaptiveShiftSuggested
                    ? 'border-amber-500/40 bg-amber-950/10 shadow-glow-teal'
                    : 'border-slate-800/80 bg-slate-900/60 hover:border-slate-700'
                  : 'border-slate-800/40 bg-slate-900/20 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold border ${badge.color}`}>
                    {badge.label}
                  </span>
                  <h3 className="font-display text-base font-bold text-white mt-1">
                    {alarm.title}
                  </h3>
                </div>

                {/* Toggle Switch */}
                <button
                  onClick={() => toggleAlarm(alarm.id)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    alarm.active ? 'bg-cyan-500' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                      alarm.active ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Time & Days */}
              <div className="flex items-center gap-3 my-3">
                <div className="flex items-center gap-1.5 font-mono text-2xl font-extrabold text-cyan-300">
                  <Clock className="h-5 w-5 text-cyan-400" />
                  <span>{alarm.time}</span>
                </div>

                <div className="flex gap-1">
                  {alarm.days.map((day, idx) => (
                    <span
                      key={idx}
                      className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono text-slate-300 border border-slate-700"
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </div>

              {/* Adaptive Snooze Shift Suggestion Box */}
              {alarm.adaptiveShiftSuggested && (
                <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300 mb-1">
                    <AlertTriangle className="h-4 w-4 text-amber-400" />
                    <span>Adaptive Circadian Shift Suggestion</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mb-2 leading-relaxed">
                    You've snoozed or missed this morning block 4 times. AI recommends shifting to <strong>{alarm.suggestedTime || '11:15 AM'}</strong> when your focus probability is 40% higher.
                  </p>
                  <button
                    onClick={() => shiftAlarmTime(alarm.id, alarm.suggestedTime || '11:15')}
                    className="flex items-center gap-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 px-3 py-1 text-xs font-bold text-amber-200 transition-colors"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Apply Shift to {alarm.suggestedTime || '11:15 AM'}</span>
                  </button>
                </div>
              )}

              {/* Footer */}
              <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>{alarm.snoozeCount === 0 ? 'Consistent follow-through' : `${alarm.snoozeCount} snoozes logged`}</span>
                <button
                  onClick={() => deleteSmartAlarm(alarm.id)}
                  className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Printable Plan Checklist Modal */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in">
          <div className="relative w-full max-w-xl rounded-3xl border border-slate-700 bg-surface-900 shadow-2xl p-6">
            
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <Printer className="h-5 w-5 text-cyan-400" />
                Printable Daily Checklist Preview
              </h3>
              <button onClick={() => setShowPrintModal(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-2 max-h-80 overflow-y-auto">
              <p className="font-bold text-cyan-400">========================================</p>
              <p className="font-bold text-white">STUDYSYNC DAILY FOCUS MANIFEST</p>
              <p className="text-slate-500">Date: {new Date().toLocaleDateString()} | Student: {settings.studentName}</p>
              <p className="font-bold text-cyan-400">========================================</p>
              
              <div className="space-y-1.5 pt-2">
                {schedule.map((s, i) => (
                  <div key={s.id} className="flex items-start gap-2">
                    <span>[ {s.completed ? 'X' : ' '} ]</span>
                    <span>{s.startTime} - {s.endTime}</span>
                    <span className="text-white font-bold">{s.title}</span>
                  </div>
                ))}
              </div>

              {backlog.length > 0 && (
                <div className="pt-3 border-t border-slate-800 text-rose-300">
                  <p className="font-bold">🚨 BACKLOG TOP PRIORITY:</p>
                  <p>• {backlog[0].courseCode}: {backlog[0].title} ({backlog[0].daysOverdue}d overdue)</p>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={() => setShowPrintModal(false)}
                className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300"
              >
                Close
              </button>
              
              <button
                onClick={() => {
                  setShowPrintModal(false);
                  printDailyPlan();
                }}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110"
              >
                <Printer className="h-4 w-4" />
                <span>Send to Printer / PDF</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Add Alarm Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in">
          <div className="relative w-full max-w-md rounded-3xl border border-slate-700 bg-surface-900 shadow-2xl p-6">
            
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-white">Create Smart Reminder</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAlarm} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Alarm Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Afternoon Spaced Recall Session"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs text-white outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Trigger Time</label>
                  <input
                    type="time"
                    required
                    value={newTime}
                    onChange={e => setNewTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Reminder Type</label>
                  <select
                    value={newType}
                    onChange={e => setNewType(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                  >
                    <option value="timetable_sync">Timetable Sync</option>
                    <option value="recovery_sprint">Recovery Sprint</option>
                    <option value="focus_reminder">Focus Reminder</option>
                    <option value="daily_digest">Daily Digest</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2 text-xs font-bold text-surface-950 shadow-glow-teal hover:brightness-110"
                >
                  Save Alarm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
