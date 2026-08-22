import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  Loader2,
  Trash2,
  Zap,
  RotateCcw,
  Target,
  Brain,
  MessageSquare,
  Bot,
  CalendarDays,
  HelpCircle,
  BookOpen
} from 'lucide-react';
import { useStudySync } from '../../context/StudySyncContext';

export const CopilotDrawer: React.FC = () => {
  const {
    isAiDrawerOpen,
    setIsAiDrawerOpen,
    aiMessages,
    sendAiMessage,
    clearAiChat,
    isAiThinking,
    rebalanceScheduleWithAi,
    setActiveTab,
    setIsDoubtSolverOpen,
    openExplainBehind,
    openQuizForTopic,
    backlog,
    courses,
    settings
  } = useStudySync();

  const [inputVal, setInputVal] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isAiDrawerOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, isAiDrawerOpen, isAiThinking]);

  if (!isAiDrawerOpen) return null;

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim() || isAiThinking) return;

    const text = inputVal;
    setInputVal('');
    await sendAiMessage(text);
  };

  const handleExecuteAction = (action: any) => {
    const type = action.type;
    if (type === 'rebalance_schedule') {
      rebalanceScheduleWithAi();
      setActiveTab('planner');
      setIsAiDrawerOpen(false);
    } else if (type === 'create_sprint') {
      setActiveTab('backlog');
      setIsAiDrawerOpen(false);
    } else if (type === 'generate_quiz') {
      const topic = backlog[0] || courses[0]?.topics[0];
      if (topic) {
        const courseCode = 'courseCode' in topic ? (topic as any).courseCode : (topic as any).courseId || 'CS201';
        openQuizForTopic(topic.title, courseCode);
      }
      setIsAiDrawerOpen(false);
    } else if (type === 'open_explain') {
      const topic = backlog[0];
      if (topic) {
        openExplainBehind(topic.title, topic.courseCode, topic.daysOverdue);
      }
      setIsAiDrawerOpen(false);
    }
  };

  const promptChips = [
    'What should I study today?',
    'Summarize my backlog',
    'I only have 1 hour, what\'s most urgent?',
    '⚡ Auto-rebalance my schedule',
    '💡 Explain Faraday Law (Like I\'m behind)',
    '🧠 Quiz me on my hardest topic'
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Sliding Panel */}
      <div className="relative w-full max-w-lg h-full flex flex-col bg-surface-900 border-l border-slate-700/80 shadow-2xl animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-surface-950/90">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-glow-teal">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-display text-base font-bold text-white">SyncBrain Copilot</h3>
                <span className="rounded-full bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-400 border border-cyan-500/30">
                  {settings.anthropicApiKey ? 'Claude Live' : 'AI Engine'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Context-Aware Academic Reasoning</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsDoubtSolverOpen(true)}
              className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-cyan-300 transition-colors"
              title="Open AI Doubt Solver"
            >
              <HelpCircle className="h-4 w-4" />
            </button>
            <button
              onClick={clearAiChat}
              className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
              title="Clear chat history"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsAiDrawerOpen(false)}
              className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {aiMessages.map(msg => {
            const isUser = msg.role === 'user';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-xs font-bold">
                    AI
                  </div>
                )}

                <div
                  className={`rounded-2xl p-4 max-w-[88%] text-xs leading-relaxed ${
                    isUser
                      ? 'bg-gradient-to-r from-cyan-600 to-indigo-600 text-white shadow-md'
                      : 'bg-slate-850 border border-slate-750 text-slate-200 shadow-sm'
                  }`}
                >
                  <div className="whitespace-pre-wrap font-sans">
                    {msg.content}
                  </div>

                  {/* Actionable buttons generated by AI */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3.5 space-y-1.5 pt-2.5 border-t border-slate-700/60">
                      <p className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">
                        Suggested Actions:
                      </p>
                      {msg.actions.map(act => (
                        <button
                          key={act.id}
                          onClick={() => handleExecuteAction(act)}
                          className="flex w-full items-center justify-between rounded-xl border border-cyan-500/40 bg-cyan-950/40 hover:bg-cyan-900/60 p-2.5 text-left text-xs font-semibold text-cyan-200 transition-all hover:scale-[1.01]"
                        >
                          <div>
                            <span className="block">{act.label}</span>
                            <span className="block text-[10px] text-slate-400 font-normal">{act.description}</span>
                          </div>
                          <Zap className="h-4 w-4 text-cyan-400 shrink-0 ml-2" />
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="text-[9px] text-slate-400 block mt-2 text-right">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isAiThinking && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                <Loader2 className="h-4 w-4 animate-spin" />
              </div>
              <div className="rounded-2xl bg-slate-850 border border-slate-800 p-3.5 text-xs text-slate-400 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                <span>SyncBrain is reasoning over your syllabus and backlog vitals...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Prompt Chips */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-900/60 overflow-x-auto flex gap-1.5">
          {promptChips.map((chip, i) => (
            <button
              key={i}
              onClick={() => sendAiMessage(chip)}
              className="shrink-0 rounded-full border border-slate-700/80 bg-slate-800/70 hover:border-cyan-500/40 hover:text-cyan-300 px-3 py-1.5 text-[11px] text-slate-300 transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-800 bg-surface-950/90 flex gap-2">
          <input
            type="text"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            placeholder="Ask 'What should I study?', 'Summarize backlog'..."
            className="flex-1 rounded-xl border border-slate-700 bg-slate-850 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none"
          />
          <button
            type="submit"
            disabled={!inputVal.trim() || isAiThinking}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-glow-teal hover:brightness-110 disabled:opacity-40 transition-all"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
