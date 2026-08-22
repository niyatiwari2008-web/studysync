export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard' | 'Extreme';
export type TopicStatus = 'not_started' | 'in_progress' | 'mastered' | 'backlogged';
export type TaskType = 'lecture' | 'active_recall' | 'problem_set' | 'reading' | 'revision' | 'exam_prep' | 'break' | 'video_block';
export type PriorityLevel = 'low' | 'medium' | 'high' | 'urgent';
export type MatrixQuadrant = 'quick_win' | 'major_project' | 'fill_in' | 'low_yield';
export type MusicMood = 'deep_focus' | 'light_background' | 'energize';

export interface Topic {
  id: string;
  courseId: string;
  moduleName: string;
  title: string;
  estimatedHours: number;
  difficulty: DifficultyLevel;
  weightagePercent: number; // percentage in syllabus
  status: TopicStatus;
  targetDate: string; // YYYY-MM-DD
  completedDate?: string;
  notes?: string;
  flashcardCount?: number;
  isHighYield?: boolean;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  color: string; // e.g. '#06B6D4', '#6366F1', '#F43F5E', '#10B981', '#F59E0B', '#8B5CF6'
  iconName: string;
  term: string;
  instructor: string;
  targetGrade: string;
  credits: number;
  syllabusRaw?: string;
  examDate?: string;
  topics: Topic[];
}

export interface ScheduleItem {
  id: string;
  title: string;
  courseId?: string;
  topicId?: string;
  type: TaskType;
  startTime: string; // "09:00"
  endTime: string;   // "10:15"
  durationMinutes: number;
  completed: boolean;
  priority: PriorityLevel;
  difficulty?: DifficultyLevel;
  date: string; // YYYY-MM-DD
  aiGenerated?: boolean;
  aiReasoning?: string;
  isMissed?: boolean;
  slotIndex?: number; // 0 to 6 for weekday
}

export interface BacklogItem {
  id: string;
  topicId: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  courseColor: string;
  title: string;
  daysOverdue: number;
  estimatedHours: number;
  impactScore: number; // 1-10 (weightage & exam proximity)
  effortScore: number; // 1-10 (difficulty & length)
  quadrant: MatrixQuadrant;
  isHighYield?: boolean;
  condensedAlternative?: string;
  condensedHours?: number;
  daysToExam?: number;
}

export interface PendingVideo {
  id: string;
  title: string;
  courseId: string;
  courseCode: string;
  courseColor: string;
  url: string;
  channelName: string;
  durationMinutes: number;
  watchedPercent: number;
  resumeTimestamp: string; // e.g. "14:20"
  relevantByDate: string; // YYYY-MM-DD
  priority: PriorityLevel;
  isOverdueBacklog: boolean;
  notes?: string;
}

export interface SmartAlarm {
  id: string;
  title: string;
  time: string; // "08:30"
  scheduleItemId?: string;
  active: boolean;
  snoozeCount: number;
  adaptiveShiftSuggested?: boolean;
  suggestedTime?: string;
  days: string[]; // e.g. ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  type: 'timetable_sync' | 'daily_digest' | 'focus_reminder' | 'recovery_sprint';
}

export interface SeniorAdvice {
  id: string;
  courseCode: string;
  topicTitle: string;
  seniorName: string;
  seniorGrade: string;
  batchYear: string;
  adviceText: string;
  keyTakeaway: string;
  likes: number;
  isLiked?: boolean;
}

export interface ClassBacklogStat {
  topicId: string;
  topicTitle: string;
  courseCode: string;
  percentClassBehind: number;
  averageCatchupHours: number;
}

export interface Flashcard {
  id: string;
  courseId: string;
  courseCode: string;
  topicId: string;
  topicTitle: string;
  question: string;
  answer: string;
  codeSnippet?: string;
  interval: number; // days
  repetition: number;
  easeFactor: number;
  nextReviewDate: string; // YYYY-MM-DD
  lastReviewed?: string;
  status: 'new' | 'learning' | 'mastered';
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  userSelected?: number;
}

export interface PeerMember {
  id: string;
  name: string;
  avatar: string;
  currentSubject: string;
  currentTask: string;
  sessionMinutes: number;
  isFocusing: boolean;
  streakDays: number;
  backlogClearedCount?: number;
}

export interface PeerPod {
  id: string;
  name: string;
  tagline: string;
  subjectFocus: string;
  memberCount: number;
  activeNow: number;
  badge: string;
  members: PeerMember[];
}

export interface WellbeingLog {
  id: string;
  date: string; // YYYY-MM-DD
  energyLevel: number; // 1-5
  stressLevel: number; // 1-5
  sleepHours: number;
  cognitiveLoad: 'Light' | 'Moderate' | 'Heavy' | 'Overloaded';
  burnoutRisk: 'Low' | 'Moderate' | 'High' | 'Severe';
  notes?: string;
  weeklyReflectionSummary?: string;
}

export interface AiMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  actions?: Array<{
    id: string;
    type: 'rebalance_schedule' | 'create_sprint' | 'generate_quiz' | 'break_down_topic' | 'add_task' | 'open_explain' | 'add_video_task';
    label: string;
    description: string;
    payload?: any;
  }>;
}

export interface UserSettings {
  anthropicApiKey: string;
  selectedModel: string; // e.g. 'claude-sonnet-4-6', 'claude-3-5-sonnet'
  studentName: string;
  university: string;
  major: string;
  semester: string;
  dailyTargetHours: number;
  preferredStartHour: string; // "08:30"
  preferredEndHour: string;   // "22:00"
  pomodoroWorkMins: number;
  pomodoroBreakMins: number;
  ambientSoundDefault: 'none' | 'rain' | 'lofi' | 'whitenoise' | 'binaural' | 'cafe';
  autoScheduleBacklog: boolean;
  dailyDigestTime: string; // "08:00"
}

export interface FocusSessionLog {
  id: string;
  date: string;
  courseId?: string;
  topicTitle: string;
  durationMinutes: number;
  ambientSoundUsed?: string;
  notes?: string;
  completedAt: string;
}

export interface DoubtSolution {
  topicTitle: string;
  coreConcept: string;
  stepByStepIntuition: string[];
  commonPitfalls: string[];
  practiceCheck: {
    question: string;
    hint: string;
    answer: string;
  };
}
