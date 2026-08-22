import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Course,
  Topic,
  ScheduleItem,
  BacklogItem,
  Flashcard,
  PeerPod,
  WellbeingLog,
  UserSettings,
  FocusSessionLog,
  AiMessage,
  PendingVideo,
  SmartAlarm,
  SeniorAdvice,
  ClassBacklogStat,
  MusicMood,
  QuizQuestion
} from '../types';
import {
  initialCourses,
  initialBacklog,
  initialSchedule,
  initialFlashcards,
  initialPeerPods,
  initialWellbeing,
  initialSettings,
  initialFocusLogs,
  initialPendingVideos,
  initialSmartAlarms,
  initialSeniorAdvices,
  initialClassBacklogStats,
  initialAiMessages
} from '../data/sampleData';
import { soundEngine } from '../services/soundEngine';
import { AiPlannerEngine } from '../services/aiPlannerEngine';

interface StudySyncContextType {
  // Navigation & Active View
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isHeroLandingView: boolean;
  setIsHeroLandingView: (hero: boolean) => void;

  // Courses & Topics
  courses: Course[];
  addCourse: (course: Course) => void;
  updateCourse: (id: string, updates: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  addTopicsToCourse: (courseId: string, topics: Topic[]) => void;
  updateTopicStatus: (courseId: string, topicId: string, status: Topic['status']) => void;

  // Schedule & Timetable
  schedule: ScheduleItem[];
  addScheduleItem: (item: ScheduleItem) => void;
  toggleScheduleItemComplete: (id: string) => void;
  deleteScheduleItem: (id: string) => void;
  rebalanceScheduleWithAi: () => void;
  rescheduleMissedSlot: (id: string) => void;
  reorderScheduleSlots: (sourceIdx: number, destIdx: number) => void;
  setSchedule: React.Dispatch<React.SetStateAction<ScheduleItem[]>>;

  // Backlog
  backlog: BacklogItem[];
  resolveBacklogItem: (id: string) => void;
  recalculateBacklog: () => void;

  // Pending Videos
  pendingVideos: PendingVideo[];
  addPendingVideo: (video: PendingVideo) => void;
  updateVideoProgress: (id: string, watchedPercent: number, resumeTimestamp: string) => void;
  convertVideoToTimetableBlock: (id: string) => void;
  deletePendingVideo: (id: string) => void;

  // Smart Alarms & Reminders
  smartAlarms: SmartAlarm[];
  toggleAlarm: (id: string) => void;
  shiftAlarmTime: (id: string, newTime: string) => void;
  addSmartAlarm: (alarm: SmartAlarm) => void;
  deleteSmartAlarm: (id: string) => void;

  // Flashcards & Active Recall
  flashcards: Flashcard[];
  addFlashcards: (cards: Flashcard[]) => void;
  reviewFlashcard: (id: string, rating: 'again' | 'hard' | 'good' | 'easy') => void;
  deleteFlashcard: (id: string) => void;

  // Peer Pods & Mentorship
  peerPods: PeerPod[];
  activePodId: string;
  setActivePodId: (id: string) => void;
  cheerPeer: (memberId: string) => void;
  seniorAdvices: SeniorAdvice[];
  likeSeniorAdvice: (id: string) => void;
  addSeniorAdvice: (advice: SeniorAdvice) => void;
  classBacklogStats: ClassBacklogStat[];

  // Wellbeing
  wellbeing: WellbeingLog[];
  logWellbeing: (log: Omit<WellbeingLog, 'id'>) => void;
  logMoodCheckin: (energy: number, stress: number) => void;

  // Focus & Pomodoro Studio
  focusMinutesRemaining: number;
  isFocusRunning: boolean;
  focusMode: 'work' | 'break';
  activeFocusTopic: string;
  completedPomodorosToday: number;
  startFocusTimer: (topicTitle?: string, minutes?: number) => void;
  pauseFocusTimer: () => void;
  resetFocusTimer: () => void;
  setFocusMinutes: (mins: number) => void;
  focusLogs: FocusSessionLog[];

  // Persistent Music & Ambient Audio
  ambientSound: 'none' | 'rain' | 'binaural' | 'whitenoise' | 'lofi' | 'cafe';
  setAmbientSound: (mode: 'none' | 'rain' | 'binaural' | 'whitenoise' | 'lofi' | 'cafe') => void;
  ambientVolume: number;
  setAmbientVolume: (vol: number) => void;
  isAudioMuted: boolean;
  toggleAudioMute: () => void;
  musicMood: MusicMood;
  setMusicMood: (mood: MusicMood) => void;
  isPlayingMusic: boolean;
  togglePlayMusic: () => void;

  // AI Copilot Chat & Modals
  isAiDrawerOpen: boolean;
  setIsAiDrawerOpen: (open: boolean) => void;
  aiMessages: AiMessage[];
  sendAiMessage: (text: string) => Promise<void>;
  clearAiChat: () => void;
  isAiThinking: boolean;

  // AI Feature Modals
  isDoubtSolverOpen: boolean;
  setIsDoubtSolverOpen: (open: boolean) => void;
  isNotesSummarizerOpen: boolean;
  setIsNotesSummarizerOpen: (open: boolean) => void;
  isExplainBehindOpen: boolean;
  explainBehindTopic: { title: string; courseCode: string; daysOverdue: number } | null;
  openExplainBehind: (title: string, courseCode: string, daysOverdue: number) => void;
  closeExplainBehind: () => void;
  isQuizArenaOpen: boolean;
  activeQuizTopic: { title: string; courseCode: string } | null;
  openQuizForTopic: (title: string, courseCode: string) => void;
  closeQuizArena: () => void;

  // Natural Language Quick Add & Plan Export
  executeQuickAdd: (text: string) => void;
  exportPlanToWhatsApp: () => void;
  printDailyPlan: () => void;

  // Zen Mode Overlay
  isZenMode: boolean;
  setIsZenMode: (zen: boolean) => void;

  // Settings & System
  settings: UserSettings;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  resetToDemoData: () => void;
  exportDataJson: () => void;
  importDataJson: (jsonStr: string) => boolean;

  // Calculated Metrics
  academicHealthScore: number;
  totalBacklogHours: number;
  todayFocusMinutes: number;
  studyStreakDays: number;
  examReadinessScore: number;
  triggerCelebration: () => void;
}

const StudySyncContext = createContext<StudySyncContextType | undefined>(undefined);

export const StudySyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isHeroLandingView, setIsHeroLandingView] = useState<boolean>(false);

  // Courses
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('studysync_courses');
    return saved ? JSON.parse(saved) : initialCourses;
  });

  // Schedule
  const [schedule, setSchedule] = useState<ScheduleItem[]>(() => {
    const saved = localStorage.getItem('studysync_schedule');
    return saved ? JSON.parse(saved) : initialSchedule;
  });

  // Backlog
  const [backlog, setBacklog] = useState<BacklogItem[]>(() => {
    const saved = localStorage.getItem('studysync_backlog');
    return saved ? JSON.parse(saved) : initialBacklog;
  });

  // Pending Videos
  const [pendingVideos, setPendingVideos] = useState<PendingVideo[]>(() => {
    const saved = localStorage.getItem('studysync_pending_videos');
    return saved ? JSON.parse(saved) : initialPendingVideos;
  });

  // Smart Alarms
  const [smartAlarms, setSmartAlarms] = useState<SmartAlarm[]>(() => {
    const saved = localStorage.getItem('studysync_smart_alarms');
    return saved ? JSON.parse(saved) : initialSmartAlarms;
  });

  // Flashcards
  const [flashcards, setFlashcards] = useState<Flashcard[]>(() => {
    const saved = localStorage.getItem('studysync_flashcards');
    return saved ? JSON.parse(saved) : initialFlashcards;
  });

  // Peer Pods & Senior Advice
  const [peerPods, setPeerPods] = useState<PeerPod[]>(() => {
    const saved = localStorage.getItem('studysync_peer_pods');
    return saved ? JSON.parse(saved) : initialPeerPods;
  });
  const [activePodId, setActivePodId] = useState<string>('pod-algo');
  const [seniorAdvices, setSeniorAdvices] = useState<SeniorAdvice[]>(() => {
    const saved = localStorage.getItem('studysync_senior_advices');
    return saved ? JSON.parse(saved) : initialSeniorAdvices;
  });
  const [classBacklogStats] = useState<ClassBacklogStat[]>(initialClassBacklogStats);

  // Wellbeing
  const [wellbeing, setWellbeing] = useState<WellbeingLog[]>(() => {
    const saved = localStorage.getItem('studysync_wellbeing');
    return saved ? JSON.parse(saved) : initialWellbeing;
  });

  // Settings
  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('studysync_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  // Focus Logs
  const [focusLogs, setFocusLogs] = useState<FocusSessionLog[]>(() => {
    const saved = localStorage.getItem('studysync_focus_logs');
    return saved ? JSON.parse(saved) : initialFocusLogs;
  });

  // Focus Timer State
  const [focusMinutesRemaining, setFocusMinutesRemaining] = useState<number>(50 * 60);
  const [isFocusRunning, setIsFocusRunning] = useState<boolean>(false);
  const [focusMode, setFocusMode] = useState<'work' | 'break'>('work');
  const [activeFocusTopic, setActiveFocusTopic] = useState<string>('CS201: Dynamic Programming 0/1 Knapsack');
  const [completedPomodorosToday, setCompletedPomodorosToday] = useState<number>(2);
  const [isZenMode, setIsZenMode] = useState<boolean>(false);

  // Persistent Music & Ambient Audio
  const [ambientSound, setAmbientSoundState] = useState<'none' | 'rain' | 'binaural' | 'whitenoise' | 'lofi' | 'cafe'>('none');
  const [ambientVolume, setAmbientVolumeState] = useState<number>(0.5);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [musicMood, setMusicMood] = useState<MusicMood>('deep_focus');
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);

  // AI Copilot
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState<boolean>(false);
  const [isAiThinking, setIsAiThinking] = useState<boolean>(false);
  const [aiMessages, setAiMessages] = useState<AiMessage[]>(() => {
    const saved = localStorage.getItem('studysync_ai_messages');
    return saved ? JSON.parse(saved) : initialAiMessages;
  });

  // AI Modals
  const [isDoubtSolverOpen, setIsDoubtSolverOpen] = useState<boolean>(false);
  const [isNotesSummarizerOpen, setIsNotesSummarizerOpen] = useState<boolean>(false);
  const [isExplainBehindOpen, setIsExplainBehindOpen] = useState<boolean>(false);
  const [explainBehindTopic, setExplainBehindTopic] = useState<{ title: string; courseCode: string; daysOverdue: number } | null>(null);
  const [isQuizArenaOpen, setIsQuizArenaOpen] = useState<boolean>(false);
  const [activeQuizTopic, setActiveQuizTopic] = useState<{ title: string; courseCode: string } | null>(null);

  // Sync to LocalStorage
  useEffect(() => { localStorage.setItem('studysync_courses', JSON.stringify(courses)); }, [courses]);
  useEffect(() => { localStorage.setItem('studysync_schedule', JSON.stringify(schedule)); }, [schedule]);
  useEffect(() => { localStorage.setItem('studysync_backlog', JSON.stringify(backlog)); }, [backlog]);
  useEffect(() => { localStorage.setItem('studysync_pending_videos', JSON.stringify(pendingVideos)); }, [pendingVideos]);
  useEffect(() => { localStorage.setItem('studysync_smart_alarms', JSON.stringify(smartAlarms)); }, [smartAlarms]);
  useEffect(() => { localStorage.setItem('studysync_flashcards', JSON.stringify(flashcards)); }, [flashcards]);
  useEffect(() => { localStorage.setItem('studysync_wellbeing', JSON.stringify(wellbeing)); }, [wellbeing]);
  useEffect(() => { localStorage.setItem('studysync_settings', JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem('studysync_focus_logs', JSON.stringify(focusLogs)); }, [focusLogs]);
  useEffect(() => { localStorage.setItem('studysync_ai_messages', JSON.stringify(aiMessages)); }, [aiMessages]);
  useEffect(() => { localStorage.setItem('studysync_senior_advices', JSON.stringify(seniorAdvices)); }, [seniorAdvices]);

  // Pomodoro Timer Engine
  useEffect(() => {
    let interval: number | undefined;
    if (isFocusRunning && focusMinutesRemaining > 0) {
      interval = window.setInterval(() => {
        setFocusMinutesRemaining(prev => prev - 1);
      }, 1000);
    } else if (isFocusRunning && focusMinutesRemaining === 0) {
      setIsFocusRunning(false);
      soundEngine.playTimerBell();
      triggerCelebration();

      if (focusMode === 'work') {
        const sessionMins = settings.pomodoroWorkMins || 50;
        setCompletedPomodorosToday(prev => prev + 1);

        const newLog: FocusSessionLog = {
          id: `fl-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          topicTitle: activeFocusTopic,
          durationMinutes: sessionMins,
          ambientSoundUsed: ambientSound,
          completedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setFocusLogs(prev => [newLog, ...prev]);

        setFocusMode('break');
        setFocusMinutesRemaining((settings.pomodoroBreakMins || 10) * 60);
      } else {
        setFocusMode('work');
        setFocusMinutesRemaining((settings.pomodoroWorkMins || 50) * 60);
      }
    }
    return () => clearInterval(interval);
  }, [isFocusRunning, focusMinutesRemaining, focusMode, activeFocusTopic, ambientSound, settings]);

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#06B6D4', '#6366F1', '#10B981', '#F43F5E', '#F59E0B']
      });
    } catch {
      // fallback
    }
  };

  // Ambient Audio Controls
  const setAmbientSound = (mode: 'none' | 'rain' | 'binaural' | 'whitenoise' | 'lofi' | 'cafe') => {
    setAmbientSoundState(mode);
    soundEngine.play(mode);
    setIsPlayingMusic(mode !== 'none');
  };

  const setAmbientVolume = (vol: number) => {
    setAmbientVolumeState(vol);
    soundEngine.setVolume(vol);
  };

  const toggleAudioMute = () => {
    const muted = soundEngine.toggleMute();
    setIsAudioMuted(muted);
  };

  const togglePlayMusic = () => {
    if (isPlayingMusic) {
      soundEngine.stop();
      setIsPlayingMusic(false);
      setAmbientSoundState('none');
    } else {
      const mode = musicMood === 'deep_focus' ? 'binaural' : musicMood === 'energize' ? 'lofi' : 'rain';
      setAmbientSound(mode);
    }
  };

  // Course Management
  const addCourse = (course: Course) => {
    setCourses(prev => [...prev, course]);
    recalculateBacklog();
  };

  const updateCourse = (id: string, updates: Partial<Course>) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteCourse = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  const addTopicsToCourse = (courseId: string, newTopics: Topic[]) => {
    setCourses(prev => prev.map(c => {
      if (c.code === courseId || c.id === courseId) {
        return { ...c, topics: [...c.topics, ...newTopics] };
      }
      return c;
    }));
    recalculateBacklog();
  };

  const updateTopicStatus = (courseId: string, topicId: string, status: Topic['status']) => {
    setCourses(prev => prev.map(c => {
      if (c.code === courseId || c.id === courseId) {
        return {
          ...c,
          topics: c.topics.map(t => t.id === topicId ? { ...t, status, completedDate: status === 'mastered' ? new Date().toISOString().split('T')[0] : undefined } : t)
        };
      }
      return c;
    }));
    recalculateBacklog();
  };

  // Schedule Operations
  const addScheduleItem = (item: ScheduleItem) => {
    setSchedule(prev => [...prev, item]);
  };

  const toggleScheduleItemComplete = (id: string) => {
    setSchedule(prev => prev.map(s => {
      if (s.id === id) {
        const nextState = !s.completed;
        if (nextState) {
          soundEngine.playChime();
          triggerCelebration();
        }
        return { ...s, completed: nextState };
      }
      return s;
    }));
  };

  const deleteScheduleItem = (id: string) => {
    setSchedule(prev => prev.filter(s => s.id !== id));
  };

  const rescheduleMissedSlot = (id: string) => {
    setSchedule(prev => prev.map(s => {
      if (s.id === id) {
        soundEngine.playChime();
        return {
          ...s,
          isMissed: false,
          startTime: '16:45',
          endTime: '17:30',
          aiGenerated: true,
          aiReasoning: 'Rescheduled into open afternoon recovery slot with AI.'
        };
      }
      return s;
    }));
  };

  const reorderScheduleSlots = (sourceIdx: number, destIdx: number) => {
    setSchedule(prev => {
      const copy = [...prev];
      const [removed] = copy.splice(sourceIdx, 1);
      copy.splice(destIdx, 0, removed);
      return copy;
    });
  };

  const rebalanceScheduleWithAi = () => {
    const { schedule: rebalanced, reasoning } = AiPlannerEngine.generateRebalancedSchedule(
      schedule,
      backlog,
      settings.dailyTargetHours
    );
    setSchedule(rebalanced);
    soundEngine.playLevelUp();
    triggerCelebration();

    // Append AI reasoning message to chat
    setAiMessages(prev => [
      ...prev,
      {
        id: `msg-rebalance-${Date.now()}`,
        role: 'assistant',
        content: `⚡ **Schedule Auto-Rebalanced!**\n\n${reasoning}\n\nI have slotted your top urgent topics and padded circadian rest buffers so you maintain flow without cognitive fatigue.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Backlog Auto-Recalculation & Resolution
  const recalculateBacklog = () => {
    const today = new Date().toISOString().split('T')[0];
    const newBacklog: BacklogItem[] = [];

    courses.forEach(course => {
      course.topics.forEach(topic => {
        const isPastDue = topic.targetDate < today;
        const isNotDone = topic.status === 'backlogged' || (isPastDue && topic.status !== 'mastered');

        if (isNotDone) {
          const daysOverdue = Math.max(1, Math.floor((new Date(today).getTime() - new Date(topic.targetDate).getTime()) / (1000 * 60 * 60 * 24)));
          
          let quadrant: BacklogItem['quadrant'] = 'quick_win';
          if (topic.difficulty === 'Extreme' || topic.estimatedHours > 4) {
            quadrant = 'major_project';
          } else if (topic.weightagePercent < 10) {
            quadrant = 'fill_in';
          }

          newBacklog.push({
            id: `b-${topic.id}`,
            topicId: topic.id,
            courseId: course.id,
            courseCode: course.code,
            courseName: course.name,
            courseColor: course.color,
            title: topic.title,
            daysOverdue,
            estimatedHours: topic.estimatedHours,
            impactScore: Math.min(10, Math.round((topic.weightagePercent / 2) + 2)),
            effortScore: topic.difficulty === 'Extreme' ? 9 : topic.difficulty === 'Hard' ? 7 : 4,
            quadrant,
            isHighYield: topic.isHighYield,
            daysToExam: course.examDate ? Math.max(1, Math.floor((new Date(course.examDate).getTime() - new Date().getTime()) / 86400000)) : 14,
            condensedAlternative: `Review 80/20 summary and 2 standard exam problems`,
            condensedHours: Math.max(1, Math.round((topic.estimatedHours * 0.4) * 10) / 10)
          });
        }
      });
    });

    setBacklog(newBacklog);
  };

  const resolveBacklogItem = (id: string) => {
    soundEngine.playLevelUp();
    triggerCelebration();

    // Mark corresponding topic as mastered
    const item = backlog.find(b => b.id === id);
    if (item) {
      updateTopicStatus(item.courseCode, item.topicId, 'mastered');
    }
    setBacklog(prev => prev.filter(b => b.id !== id));
  };

  // Pending Videos Operations
  const addPendingVideo = (video: PendingVideo) => {
    setPendingVideos(prev => [video, ...prev]);
  };

  const updateVideoProgress = (id: string, watchedPercent: number, resumeTimestamp: string) => {
    setPendingVideos(prev => prev.map(v => v.id === id ? {
      ...v,
      watchedPercent,
      resumeTimestamp,
      isOverdueBacklog: watchedPercent < 100 && v.isOverdueBacklog
    } : v));
    if (watchedPercent >= 100) {
      soundEngine.playChime();
      triggerCelebration();
    }
  };

  const convertVideoToTimetableBlock = (id: string) => {
    const video = pendingVideos.find(v => v.id === id);
    if (!video) return;

    const newItem: ScheduleItem = {
      id: `sch-video-${Date.now()}`,
      title: `🎥 Video: ${video.title} (${video.channelName})`,
      courseId: video.courseCode,
      type: 'video_block',
      startTime: '15:30',
      endTime: '16:15',
      durationMinutes: video.durationMinutes || 45,
      completed: false,
      priority: video.priority,
      date: new Date().toISOString().split('T')[0],
      aiGenerated: true,
      aiReasoning: 'Slotted from Pending Videos tracker to clear overdue visual concepts.'
    };
    addScheduleItem(newItem);
    soundEngine.playChime();
    setActiveTab('planner');
  };

  const deletePendingVideo = (id: string) => {
    setPendingVideos(prev => prev.filter(v => v.id !== id));
  };

  // Smart Alarms Operations
  const toggleAlarm = (id: string) => {
    setSmartAlarms(prev => prev.map(a => a.id === id ? { ...a, active: !a.active } : a));
  };

  const shiftAlarmTime = (id: string, newTime: string) => {
    setSmartAlarms(prev => prev.map(a => a.id === id ? { ...a, time: newTime, adaptiveShiftSuggested: false } : a));
    soundEngine.playChime();
  };

  const addSmartAlarm = (alarm: SmartAlarm) => {
    setSmartAlarms(prev => [...prev, alarm]);
  };

  const deleteSmartAlarm = (id: string) => {
    setSmartAlarms(prev => prev.filter(a => a.id !== id));
  };

  // Flashcards Operations
  const addFlashcards = (cards: Flashcard[]) => {
    setFlashcards(prev => [...cards, ...prev]);
    soundEngine.playChime();
  };

  const reviewFlashcard = (id: string, rating: 'again' | 'hard' | 'good' | 'easy') => {
    soundEngine.playChime();
    setFlashcards(prev => prev.map(fc => {
      if (fc.id === id) {
        const nextInterval = rating === 'again' ? 1 : rating === 'hard' ? Math.max(1, fc.interval * 1.2) : rating === 'good' ? fc.interval * 2.2 : fc.interval * 3.5;
        return {
          ...fc,
          interval: Math.round(nextInterval),
          repetition: fc.repetition + 1,
          status: rating === 'easy' && fc.repetition >= 2 ? 'mastered' : 'learning',
          lastReviewed: new Date().toISOString().split('T')[0]
        };
      }
      return fc;
    }));
  };

  const deleteFlashcard = (id: string) => {
    setFlashcards(prev => prev.filter(fc => fc.id !== id));
  };

  // Peer & Senior Advice
  const cheerPeer = (memberId: string) => {
    soundEngine.playChime();
    triggerCelebration();
  };

  const likeSeniorAdvice = (id: string) => {
    setSeniorAdvices(prev => prev.map(a => a.id === id ? {
      ...a,
      likes: a.isLiked ? a.likes - 1 : a.likes + 1,
      isLiked: !a.isLiked
    } : a));
  };

  const addSeniorAdvice = (advice: SeniorAdvice) => {
    setSeniorAdvices(prev => [advice, ...prev]);
  };

  // Wellbeing
  const logWellbeing = (log: Omit<WellbeingLog, 'id'>) => {
    const newLog: WellbeingLog = {
      ...log,
      id: `wb-${Date.now()}`
    };
    setWellbeing(prev => [newLog, ...prev]);
    soundEngine.playChime();
  };

  const logMoodCheckin = (energy: number, stress: number) => {
    logWellbeing({
      date: new Date().toISOString().split('T')[0],
      energyLevel: energy,
      stressLevel: stress,
      sleepHours: 7.5,
      cognitiveLoad: stress > 3 ? 'Heavy' : 'Moderate',
      burnoutRisk: stress >= 4 && energy <= 2 ? 'High' : 'Low',
      notes: `1-tap check-in: Energy ${energy}/5, Stress ${stress}/5.`
    });
  };

  // Focus Timer Actions
  const startFocusTimer = (topicTitle?: string, minutes?: number) => {
    if (topicTitle) setActiveFocusTopic(topicTitle);
    if (minutes) setFocusMinutesRemaining(minutes * 60);
    setIsFocusRunning(true);
    // Auto start ambient audio if set
    if (ambientSound === 'none') {
      const autoSound = musicMood === 'deep_focus' ? 'binaural' : 'rain';
      setAmbientSound(autoSound);
    }
  };

  const pauseFocusTimer = () => {
    setIsFocusRunning(false);
  };

  const resetFocusTimer = () => {
    setIsFocusRunning(false);
    setFocusMinutesRemaining((settings.pomodoroWorkMins || 50) * 60);
  };

  const setFocusMinutes = (mins: number) => {
    setFocusMinutesRemaining(mins * 60);
  };

  // AI Chat & Drawer
  const sendAiMessage = async (text: string) => {
    const userMsg: AiMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setAiMessages(prev => [...prev, userMsg]);
    setIsAiThinking(true);

    try {
      const reply = await AiPlannerEngine.handleChatQuery(
        text,
        aiMessages,
        {
          courses,
          schedule,
          backlog,
          flashcards,
          wellbeing,
          settings,
          pendingVideos
        }
      );
      setAiMessages(prev => [...prev, reply]);
      soundEngine.playChime();
    } catch {
      // fallback
    } finally {
      setIsAiThinking(false);
    }
  };

  const clearAiChat = () => {
    setAiMessages(initialAiMessages);
  };

  // AI Modals
  const openExplainBehind = (title: string, courseCode: string, daysOverdue: number) => {
    setExplainBehindTopic({ title, courseCode, daysOverdue });
    setIsExplainBehindOpen(true);
  };

  const closeExplainBehind = () => {
    setIsExplainBehindOpen(false);
    setExplainBehindTopic(null);
  };

  const openQuizForTopic = (title: string, courseCode: string) => {
    setActiveQuizTopic({ title, courseCode });
    setIsQuizArenaOpen(true);
  };

  const closeQuizArena = () => {
    setIsQuizArenaOpen(false);
    setActiveQuizTopic(null);
  };

  // Quick Add NLP & Export
  const executeQuickAdd = (text: string) => {
    const parsed = AiPlannerEngine.parseQuickAdd(text, courses);
    const newItem: ScheduleItem = {
      id: `sch-quick-${Date.now()}`,
      title: parsed.title,
      type: parsed.type,
      startTime: parsed.startTime,
      endTime: parsed.endTime,
      durationMinutes: parsed.durationMinutes,
      courseId: parsed.courseId,
      priority: parsed.priority,
      completed: false,
      date: parsed.date,
      aiGenerated: true,
      aiReasoning: 'Parsed directly from natural-language quick add bar.'
    };
    addScheduleItem(newItem);
    soundEngine.playChime();
    triggerCelebration();
  };

  const exportPlanToWhatsApp = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    let text = `📚 *StudySync Plan for ${today}*\n\n`;
    schedule.forEach((s, idx) => {
      text += `${idx + 1}. [${s.startTime} - ${s.endTime}] ${s.completed ? '✅' : '⏳'} *${s.title}* (${s.durationMinutes}m)\n`;
    });
    if (backlog.length > 0) {
      text += `\n🚨 *Top Backlog to Recover:* ${backlog[0].courseCode} - ${backlog[0].title} (${backlog[0].daysOverdue}d overdue)`;
    }
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const printDailyPlan = () => {
    window.print();
  };

  // Settings
  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const resetToDemoData = () => {
    setCourses(initialCourses);
    setSchedule(initialSchedule);
    setBacklog(initialBacklog);
    setPendingVideos(initialPendingVideos);
    setSmartAlarms(initialSmartAlarms);
    setFlashcards(initialFlashcards);
    setPeerPods(initialPeerPods);
    setSeniorAdvices(initialSeniorAdvices);
    setWellbeing(initialWellbeing);
    setSettings(initialSettings);
    setAiMessages(initialAiMessages);
    soundEngine.playLevelUp();
    triggerCelebration();
  };

  const exportDataJson = () => {
    const exportObj = {
      courses,
      schedule,
      backlog,
      pendingVideos,
      smartAlarms,
      flashcards,
      wellbeing,
      settings
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportObj, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `StudySync-Backup-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importDataJson = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.courses) setCourses(data.courses);
      if (data.schedule) setSchedule(data.schedule);
      if (data.backlog) setBacklog(data.backlog);
      if (data.pendingVideos) setPendingVideos(data.pendingVideos);
      if (data.smartAlarms) setSmartAlarms(data.smartAlarms);
      if (data.flashcards) setFlashcards(data.flashcards);
      if (data.settings) setSettings(data.settings);
      soundEngine.playLevelUp();
      triggerCelebration();
      return true;
    } catch {
      return false;
    }
  };

  // Calculated Metrics
  const totalBacklogHours = backlog.reduce((acc, b) => acc + (b.condensedHours || b.estimatedHours), 0);
  const academicHealthScore = Math.max(45, Math.min(100, Math.round(100 - (backlog.length * 8) + (schedule.filter(s => s.completed).length * 4))));
  const examReadinessScore = Math.min(100, Math.max(60, Math.round(100 - (backlog.filter(b => b.isHighYield).length * 10))));
  const todayFocusMinutes = focusLogs.filter(f => f.date === new Date().toISOString().split('T')[0]).reduce((a, b) => a + b.durationMinutes, 0);
  const studyStreakDays = 14;

  return (
    <StudySyncContext.Provider
      value={{
        activeTab,
        setActiveTab,
        isHeroLandingView,
        setIsHeroLandingView,
        courses,
        addCourse,
        updateCourse,
        deleteCourse,
        addTopicsToCourse,
        updateTopicStatus,
        schedule,
        addScheduleItem,
        toggleScheduleItemComplete,
        deleteScheduleItem,
        rebalanceScheduleWithAi,
        rescheduleMissedSlot,
        reorderScheduleSlots,
        setSchedule,
        backlog,
        resolveBacklogItem,
        recalculateBacklog,
        pendingVideos,
        addPendingVideo,
        updateVideoProgress,
        convertVideoToTimetableBlock,
        deletePendingVideo,
        smartAlarms,
        toggleAlarm,
        shiftAlarmTime,
        addSmartAlarm,
        deleteSmartAlarm,
        flashcards,
        addFlashcards,
        reviewFlashcard,
        deleteFlashcard,
        peerPods,
        activePodId,
        setActivePodId,
        cheerPeer,
        seniorAdvices,
        likeSeniorAdvice,
        addSeniorAdvice,
        classBacklogStats,
        wellbeing,
        logWellbeing,
        logMoodCheckin,
        focusMinutesRemaining,
        isFocusRunning,
        focusMode,
        activeFocusTopic,
        completedPomodorosToday,
        startFocusTimer,
        pauseFocusTimer,
        resetFocusTimer,
        setFocusMinutes,
        focusLogs,
        ambientSound,
        setAmbientSound,
        ambientVolume,
        setAmbientVolume,
        isAudioMuted,
        toggleAudioMute,
        musicMood,
        setMusicMood,
        isPlayingMusic,
        togglePlayMusic,
        isAiDrawerOpen,
        setIsAiDrawerOpen,
        aiMessages,
        sendAiMessage,
        clearAiChat,
        isAiThinking,
        isDoubtSolverOpen,
        setIsDoubtSolverOpen,
        isNotesSummarizerOpen,
        setIsNotesSummarizerOpen,
        isExplainBehindOpen,
        explainBehindTopic,
        openExplainBehind,
        closeExplainBehind,
        isQuizArenaOpen,
        activeQuizTopic,
        openQuizForTopic,
        closeQuizArena,
        executeQuickAdd,
        exportPlanToWhatsApp,
        printDailyPlan,
        isZenMode,
        setIsZenMode,
        settings,
        updateSettings,
        resetToDemoData,
        exportDataJson,
        importDataJson,
        academicHealthScore,
        totalBacklogHours,
        todayFocusMinutes,
        studyStreakDays,
        examReadinessScore,
        triggerCelebration
      }}
    >
      {children}
    </StudySyncContext.Provider>
  );
};

export const useStudySync = () => {
  const context = useContext(StudySyncContext);
  if (!context) {
    throw new Error('useStudySync must be used within a StudySyncProvider');
  }
  return context;
};
