import React, { useState } from 'react';
import {
  X,
  Key,
  Sliders,
  User,
  Download,
  Upload,
  RotateCcw,
  Sparkles,
  Check,
  Eye,
  EyeOff,
  Database
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';

interface SettingsModalProps {
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const {
    settings,
    updateSettings,
    resetToDemoData,
    exportDataJson,
    importDataJson,
    triggerCelebration
  } = useStudySync();

  const [apiKey, setApiKey] = useState(settings.anthropicApiKey || '');
  const [showKey, setShowKey] = useState(false);
  const [selectedModel, setSelectedModel] = useState(settings.selectedModel || 'claude-3-7-sonnet-20250219');
  const [studentName, setStudentName] = useState(settings.studentName || 'Maya Lin');
  const [university, setUniversity] = useState(settings.university || 'UC Berkeley');
  const [major, setMajor] = useState(settings.major || 'Computer Science & Cognitive Science');
  const [targetHours, setTargetHours] = useState(settings.dailyTargetHours || 5.5);
  const [pomodoroWork, setPomodoroWork] = useState(settings.pomodoroWorkMins || 50);
  const [pomodoroBreak, setPomodoroBreak] = useState(settings.pomodoroBreakMins || 10);
  const [importJsonText, setImportJsonText] = useState('');
  const [showImportBox, setShowImportBox] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      anthropicApiKey: apiKey.trim(),
      selectedModel,
      studentName: studentName.trim(),
      university: university.trim(),
      major: major.trim(),
      dailyTargetHours: targetHours,
      pomodoroWorkMins: pomodoroWork,
      pomodoroBreakMins: pomodoroBreak
    });
    setSavedSuccess(true);
    triggerCelebration();
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  const handleImport = () => {
    if (!importJsonText.trim()) return;
    const ok = importDataJson(importJsonText.trim());
    if (ok) {
      setShowImportBox(false);
      onClose();
    } else {
      alert('Invalid JSON file format.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-700 bg-surface-900 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-surface-950/80">
          <div className="flex items-center gap-2.5">
            <Sliders className="h-5 w-5 text-cyan-400" />
            <h3 className="font-display text-lg font-bold text-white">StudySync Preferences & AI Keys</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          {/* 1. Claude API Configuration */}
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Key className="h-4 w-4 text-cyan-400" />
                <h4 className="text-xs font-bold uppercase text-cyan-300">Anthropic Claude API Integration</h4>
              </div>
              <span className="text-[10px] text-cyan-400 bg-cyan-900/60 px-2 py-0.5 rounded border border-cyan-500/30">
                Optional: Autonomous Fallback Active
              </span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              StudySync includes a built-in zero-config autonomous planner. To use live Claude Sonnet models, enter your Anthropic API key below.
            </p>

            <div className="space-y-2">
              <label className="text-xs text-slate-300 font-semibold block">Anthropic API Key</label>
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={e => setApiKey(e.target.value)}
                  placeholder="sk-ant-api03-..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-850 p-2.5 pr-10 text-xs font-mono text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                >
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Preferred Claude Model</label>
              <select
                value={selectedModel}
                onChange={e => setSelectedModel(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-850 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
              >
                <option value="claude-3-7-sonnet-20250219">Claude 3.7 Sonnet (Latest & Highest Reasoning)</option>
                <option value="claude-3-5-sonnet-20241022">Claude 3.5 Sonnet</option>
                <option value="claude-3-5-haiku-20241022">Claude 3.5 Haiku (Fastest)</option>
              </select>
            </div>
          </div>

          {/* 2. Student Profile */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>Student Profile</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Name</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={e => setStudentName(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">University / College</label>
                <input
                  type="text"
                  value={university}
                  onChange={e => setUniversity(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs text-slate-400 block mb-1">Major / Concentration</label>
                <input
                  type="text"
                  value={major}
                  onChange={e => setMajor(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* 3. Study & Pomodoro Targets */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase text-slate-400">Study Pacing & Timers</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Daily Target (Hours)</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  step="0.5"
                  value={targetHours}
                  onChange={e => setTargetHours(parseFloat(e.target.value) || 5)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Pomodoro Work (Mins)</label>
                <input
                  type="number"
                  min="15"
                  max="90"
                  step="5"
                  value={pomodoroWork}
                  onChange={e => setPomodoroWork(parseInt(e.target.value) || 50)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Break Duration (Mins)</label>
                <input
                  type="number"
                  min="5"
                  max="30"
                  step="1"
                  value={pomodoroBreak}
                  onChange={e => setPomodoroBreak(parseInt(e.target.value) || 10)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-xs text-white focus:border-cyan-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* 4. Data Persistence & Backup */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3">
            <h4 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
              <Database className="h-4 w-4" />
              <span>Data Persistence & Backup</span>
            </h4>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={exportDataJson}
                className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export JSON Backup</span>
              </button>

              <button
                type="button"
                onClick={() => setShowImportBox(!showImportBox)}
                className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Import JSON</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (confirm('Reset all courses, tasks, flashcards and logs to rich demo data?')) {
                    resetToDemoData();
                    onClose();
                  }
                }}
                className="flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-950/30 hover:bg-rose-900/40 px-3.5 py-2 text-xs font-semibold text-rose-300 transition-colors ml-auto"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset to Sample Data</span>
              </button>
            </div>

            {showImportBox && (
              <div className="space-y-2 pt-2">
                <textarea
                  rows={3}
                  value={importJsonText}
                  onChange={e => setImportJsonText(e.target.value)}
                  placeholder="Paste JSON backup text here..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-850 p-2.5 text-xs font-mono text-slate-200 outline-none"
                />
                <button
                  type="button"
                  onClick={handleImport}
                  className="rounded-lg bg-cyan-500 px-3.5 py-1.5 text-xs font-bold text-surface-950"
                >
                  Confirm Import
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-slate-800 bg-surface-950/80">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
          >
            Close
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-2 text-xs font-bold text-white shadow-glow-teal hover:brightness-110 transition-all"
          >
            {savedSuccess ? (
              <>
                <Check className="h-4 w-4" />
                <span>Saved!</span>
              </>
            ) : (
              <span>Save Preferences</span>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
