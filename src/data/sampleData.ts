import {
  Course,
  ScheduleItem,
  BacklogItem,
  Flashcard,
  PeerPod,
  WellbeingLog,
  UserSettings,
  FocusSessionLog,
  PendingVideo,
  SmartAlarm,
  SeniorAdvice,
  ClassBacklogStat,
  AiMessage
} from '../types';

export const initialCourses: Course[] = [
  {
    id: 'course-cs201',
    code: 'CS201',
    name: 'Data Structures & Algorithms',
    color: '#06B6D4',
    iconName: 'Code',
    term: 'Spring 2026',
    instructor: 'Dr. Elena Rostova',
    targetGrade: 'A',
    credits: 4,
    examDate: '2026-03-25',
    syllabusRaw: 'Unit 1: Graph Theory & BFS/DFS. Unit 2: Shortest Paths (Dijkstra/Bellman-Ford). Unit 3: Dynamic Programming (0/1 Knapsack, LCS). Unit 4: Balanced Search Trees (AVL, Red-Black). Unit 5: Amortized Complexity Analysis.',
    topics: [
      {
        id: 'cs-t1',
        courseId: 'CS201',
        moduleName: 'Unit 1: Graph Algorithms',
        title: 'BFS, DFS & Topological Sort',
        estimatedHours: 3.5,
        difficulty: 'Medium',
        weightagePercent: 12,
        status: 'mastered',
        targetDate: '2026-02-10',
        completedDate: '2026-02-09',
        isHighYield: true,
        flashcardCount: 6
      },
      {
        id: 'cs-t2',
        courseId: 'CS201',
        moduleName: 'Unit 1: Graph Algorithms',
        title: 'Dijkstra & A* Shortest Path Algorithms',
        estimatedHours: 4.0,
        difficulty: 'Hard',
        weightagePercent: 15,
        status: 'backlogged',
        targetDate: '2026-02-18',
        isHighYield: true,
        notes: 'Need to review priority queue implementation and negative edge weight traps.',
        flashcardCount: 8
      },
      {
        id: 'cs-t3',
        courseId: 'CS201',
        moduleName: 'Unit 2: Dynamic Programming',
        title: 'Memoization vs Tabulation & 0/1 Knapsack',
        estimatedHours: 5.0,
        difficulty: 'Extreme',
        weightagePercent: 20,
        status: 'in_progress',
        targetDate: '2026-02-26',
        isHighYield: true,
        flashcardCount: 12
      },
      {
        id: 'cs-t4',
        courseId: 'CS201',
        moduleName: 'Unit 2: Dynamic Programming',
        title: 'Longest Common Subsequence & Matrix Chain Multiplication',
        estimatedHours: 4.5,
        difficulty: 'Hard',
        weightagePercent: 15,
        status: 'not_started',
        targetDate: '2026-03-05',
        isHighYield: false,
        flashcardCount: 5
      },
      {
        id: 'cs-t5',
        courseId: 'CS201',
        moduleName: 'Unit 3: Balanced Search Trees',
        title: 'Red-Black Tree Invariants & Rotations',
        estimatedHours: 4.0,
        difficulty: 'Hard',
        weightagePercent: 14,
        status: 'not_started',
        targetDate: '2026-03-14',
        isHighYield: true,
        flashcardCount: 4
      }
    ]
  },
  {
    id: 'course-math240',
    code: 'MATH240',
    name: 'Linear Algebra & Multivariable Calc',
    color: '#6366F1',
    iconName: 'Binary',
    term: 'Spring 2026',
    instructor: 'Prof. Marcus Vance',
    targetGrade: 'A-',
    credits: 4,
    examDate: '2026-03-18',
    syllabusRaw: 'Module 1: Matrix Inverses, Subspaces & Rank. Module 2: Eigenvalues, Eigenvectors & Diagonalization. Module 3: Singular Value Decomposition (SVD). Module 4: Gradient Vector Fields & Divergence.',
    topics: [
      {
        id: 'math-t1',
        courseId: 'MATH240',
        moduleName: 'Module 1: Vector Spaces',
        title: 'Row Reduction, Null Space & Column Space',
        estimatedHours: 3.0,
        difficulty: 'Medium',
        weightagePercent: 10,
        status: 'mastered',
        targetDate: '2026-02-08',
        completedDate: '2026-02-08',
        isHighYield: false,
        flashcardCount: 7
      },
      {
        id: 'math-t2',
        courseId: 'MATH240',
        moduleName: 'Module 2: Spectral Theory',
        title: 'Eigenvalues, Diagonalization & Characteristic Polynomials',
        estimatedHours: 4.5,
        difficulty: 'Hard',
        weightagePercent: 18,
        status: 'backlogged',
        targetDate: '2026-02-19',
        isHighYield: true,
        notes: 'Midterm 1 exam heavily tests geometric vs algebraic multiplicity.',
        flashcardCount: 9
      },
      {
        id: 'math-t3',
        courseId: 'MATH240',
        moduleName: 'Module 2: Spectral Theory',
        title: 'Singular Value Decomposition (SVD) & Pseudoinverses',
        estimatedHours: 4.0,
        difficulty: 'Extreme',
        weightagePercent: 16,
        status: 'not_started',
        targetDate: '2026-03-02',
        isHighYield: true,
        flashcardCount: 6
      },
      {
        id: 'math-t4',
        courseId: 'MATH240',
        moduleName: 'Module 3: Multivariable Calculus',
        title: 'Jacobian Matrices, Gradient Fields & Curl',
        estimatedHours: 3.5,
        difficulty: 'Medium',
        weightagePercent: 14,
        status: 'not_started',
        targetDate: '2026-03-10',
        isHighYield: false,
        flashcardCount: 4
      }
    ]
  },
  {
    id: 'course-phys150',
    code: 'PHYS150',
    name: 'Electromagnetism & Wave Physics',
    color: '#F43F5E',
    iconName: 'Zap',
    term: 'Spring 2026',
    instructor: 'Dr. Arthur Sterling',
    targetGrade: 'B+',
    credits: 4,
    examDate: '2026-03-04',
    syllabusRaw: 'Part I: Gauss Law & Electric Flux. Part II: Ampere Law & Magnetic Induction. Part III: Maxwell Equations & Poynting Vector. Part IV: Wave Propagation & Optics.',
    topics: [
      {
        id: 'phys-t1',
        courseId: 'PHYS150',
        moduleName: 'Part I: Electrostatics',
        title: 'Gauss Law with Cylindrical & Spherical Symmetry',
        estimatedHours: 3.5,
        difficulty: 'Hard',
        weightagePercent: 15,
        status: 'mastered',
        targetDate: '2026-02-05',
        completedDate: '2026-02-06',
        isHighYield: true,
        flashcardCount: 8
      },
      {
        id: 'phys-t2',
        courseId: 'PHYS150',
        moduleName: 'Part II: Magnetism',
        title: 'Faraday Law, Lenz Law & Inductance Circuits',
        estimatedHours: 4.0,
        difficulty: 'Hard',
        weightagePercent: 20,
        status: 'backlogged',
        targetDate: '2026-02-16',
        isHighYield: true,
        notes: 'Exam in 10 days! Critical to practice changing magnetic flux problems.',
        flashcardCount: 10
      },
      {
        id: 'phys-t3',
        courseId: 'PHYS150',
        moduleName: 'Part III: Maxwell Equations',
        title: 'Displacement Current & Maxwell Correction Term',
        estimatedHours: 3.5,
        difficulty: 'Medium',
        weightagePercent: 12,
        status: 'not_started',
        targetDate: '2026-03-01',
        isHighYield: false,
        flashcardCount: 5
      }
    ]
  },
  {
    id: 'course-cog100',
    code: 'COG100',
    name: 'Cognitive Neuroscience & AI Models',
    color: '#10B981',
    iconName: 'Brain',
    term: 'Spring 2026',
    instructor: 'Dr. Sarah Al-Mansoor',
    targetGrade: 'A',
    credits: 3,
    examDate: '2026-04-02',
    syllabusRaw: 'Chapter 1: Neural Plasticity & Hebbian Learning. Chapter 2: Visual Cortex Hierarchies & CNN Analogies. Chapter 3: Hippocampal Replay & Memory Consolidation.',
    topics: [
      {
        id: 'cog-t1',
        courseId: 'COG100',
        moduleName: 'Chapter 1: Neural Mechanisms',
        title: 'Synaptic Plasticity & LTP/LTD Signaling',
        estimatedHours: 2.5,
        difficulty: 'Easy',
        weightagePercent: 10,
        status: 'mastered',
        targetDate: '2026-02-02',
        completedDate: '2026-02-03',
        isHighYield: false,
        flashcardCount: 6
      },
      {
        id: 'cog-t2',
        courseId: 'COG100',
        moduleName: 'Chapter 2: Visual Perception',
        title: 'V1/V2 Retinotopic Maps & Feature Detectors',
        estimatedHours: 3.0,
        difficulty: 'Medium',
        weightagePercent: 15,
        status: 'in_progress',
        targetDate: '2026-02-28',
        isHighYield: true,
        flashcardCount: 7
      }
    ]
  }
];

export const initialBacklog: BacklogItem[] = [
  {
    id: 'b-phys-t2',
    topicId: 'phys-t2',
    courseId: 'PHYS150',
    courseCode: 'PHYS150',
    courseName: 'Electromagnetism & Wave Physics',
    courseColor: '#F43F5E',
    title: 'Faraday Law, Lenz Law & Inductance Circuits',
    daysOverdue: 6,
    estimatedHours: 4.0,
    impactScore: 9,
    effortScore: 7,
    quadrant: 'quick_win',
    isHighYield: true,
    daysToExam: 10,
    condensedAlternative: 'Master Lenz rule sign convention + 3 classic solenoid induction questions',
    condensedHours: 1.5
  },
  {
    id: 'b-cs-t2',
    topicId: 'cs-t2',
    courseId: 'CS201',
    courseCode: 'CS201',
    courseName: 'Data Structures & Algorithms',
    courseColor: '#06B6D4',
    title: 'Dijkstra & A* Shortest Path Algorithms',
    daysOverdue: 4,
    estimatedHours: 4.0,
    impactScore: 8,
    effortScore: 6,
    quadrant: 'quick_win',
    isHighYield: true,
    daysToExam: 31,
    condensedAlternative: 'Review Dijkstra priority queue invariant + 2 LeetCode shortest path problems',
    condensedHours: 1.25
  },
  {
    id: 'b-math-t2',
    topicId: 'math-t2',
    courseId: 'MATH240',
    courseCode: 'MATH240',
    courseName: 'Linear Algebra & Multivariable Calc',
    courseColor: '#6366F1',
    title: 'Eigenvalues, Diagonalization & Characteristic Polynomials',
    daysOverdue: 3,
    estimatedHours: 4.5,
    impactScore: 8,
    effortScore: 8,
    quadrant: 'major_project',
    isHighYield: true,
    daysToExam: 24,
    condensedAlternative: 'Focus on 2x2/3x3 characteristic equations and eigenspace dimension checks',
    condensedHours: 2.0
  }
];

export const initialSchedule: ScheduleItem[] = [
  {
    id: 'sch-1',
    title: 'Live Lecture: CS201 Dynamic Programming',
    courseId: 'CS201',
    type: 'lecture',
    startTime: '09:00',
    endTime: '10:15',
    durationMinutes: 75,
    completed: true,
    priority: 'high',
    date: new Date().toISOString().split('T')[0],
    slotIndex: 0
  },
  {
    id: 'sch-2',
    title: '⚡ Catch-Up Sprint: Faraday Law & Solenoid Flux',
    courseId: 'PHYS150',
    topicId: 'phys-t2',
    type: 'revision',
    startTime: '10:30',
    endTime: '11:45',
    durationMinutes: 75,
    completed: true,
    priority: 'urgent',
    difficulty: 'Hard',
    date: new Date().toISOString().split('T')[0],
    aiGenerated: true,
    aiReasoning: 'Prioritized Physics: PHYS150 Exam is in 10 days and weightage is 20%.',
    slotIndex: 1
  },
  {
    id: 'sch-3',
    title: 'Active Recall Deck: Graph Algorithms & Heuristics',
    courseId: 'CS201',
    topicId: 'cs-t1',
    type: 'active_recall',
    startTime: '13:00',
    endTime: '13:45',
    durationMinutes: 45,
    completed: false,
    priority: 'medium',
    difficulty: 'Medium',
    date: new Date().toISOString().split('T')[0],
    aiGenerated: true,
    aiReasoning: 'Scheduled based on active recall spaced repetition retention interval.',
    slotIndex: 2
  },
  {
    id: 'sch-4',
    title: 'MATH240 Problem Set: Characteristic Equations & Trace',
    courseId: 'MATH240',
    topicId: 'math-t2',
    type: 'problem_set',
    startTime: '14:00',
    endTime: '15:15',
    durationMinutes: 75,
    completed: false,
    priority: 'high',
    difficulty: 'Hard',
    date: new Date().toISOString().split('T')[0],
    slotIndex: 3
  },
  {
    id: 'sch-5',
    title: 'Pending Video: 3Blue1Brown - Essence of Linear Algebra (Eigenvalues)',
    courseId: 'MATH240',
    type: 'video_block',
    startTime: '15:45',
    endTime: '16:30',
    durationMinutes: 45,
    completed: false,
    priority: 'medium',
    date: new Date().toISOString().split('T')[0],
    aiGenerated: true,
    aiReasoning: 'Slotted to clarify geometric visual intuition for eigenvalue diagonalization.',
    slotIndex: 4
  },
  {
    id: 'sch-6',
    title: 'Evening Synthesis & Daily Backlog Triage',
    type: 'revision',
    startTime: '17:00',
    endTime: '17:30',
    durationMinutes: 30,
    completed: false,
    priority: 'low',
    date: new Date().toISOString().split('T')[0],
    aiGenerated: true,
    aiReasoning: 'Consolidates today learning and plans tomorrow load without burnout.',
    slotIndex: 5
  }
];

export const initialPendingVideos: PendingVideo[] = [
  {
    id: 'pv-1',
    title: 'Essence of Linear Algebra: Eigenvectors and Eigenvalues',
    courseId: 'MATH240',
    courseCode: 'MATH240',
    courseColor: '#6366F1',
    url: 'https://youtube.com/watch?v=PFDu9oVAE-g',
    channelName: '3Blue1Brown',
    durationMinutes: 17,
    watchedPercent: 45,
    resumeTimestamp: '07:42',
    relevantByDate: '2026-02-20',
    priority: 'high',
    isOverdueBacklog: true,
    notes: 'Pay attention to how eigenvectors remain on their span during linear transformation.'
  },
  {
    id: 'pv-2',
    title: 'Dijkstra Algorithm Explained Step-by-Step with Min-Heap',
    courseId: 'CS201',
    courseCode: 'CS201',
    courseColor: '#06B6D4',
    url: 'https://youtube.com/watch?v=bZkzH5x0Ikk',
    channelName: 'Abdul Bari',
    durationMinutes: 28,
    watchedPercent: 0,
    resumeTimestamp: '00:00',
    relevantByDate: '2026-02-18',
    priority: 'urgent',
    isOverdueBacklog: true,
    notes: 'Watch before starting homework 3 graph traversal assignment.'
  },
  {
    id: 'pv-3',
    title: 'Faraday Law & Lenz Law Induction Visualized',
    courseId: 'PHYS150',
    courseCode: 'PHYS150',
    courseColor: '#F43F5E',
    url: 'https://youtube.com/watch?v=txmKr69jGBk',
    channelName: 'Michel van Biezen',
    durationMinutes: 22,
    watchedPercent: 70,
    resumeTimestamp: '15:24',
    relevantByDate: '2026-02-24',
    priority: 'high',
    isOverdueBacklog: false,
    notes: 'Great visual breakdown of the negative sign representing opposition to changing flux.'
  },
  {
    id: 'pv-4',
    title: 'Visualizing Deep CNN Representations & Retinotopy',
    courseId: 'COG100',
    courseCode: 'COG100',
    courseColor: '#10B981',
    url: 'https://youtube.com/watch?v=4dO8gqVvI8I',
    channelName: 'Stanford CS231n',
    durationMinutes: 45,
    watchedPercent: 10,
    resumeTimestamp: '04:30',
    relevantByDate: '2026-03-01',
    priority: 'medium',
    isOverdueBacklog: false,
    notes: 'Good conceptual bridge between biological V1 receptive fields and convolutional kernels.'
  }
];

export const initialSmartAlarms: SmartAlarm[] = [
  {
    id: 'alm-1',
    title: 'Daily Morning Digest & Plan Sync',
    time: '08:15',
    active: true,
    snoozeCount: 0,
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    type: 'daily_digest'
  },
  {
    id: 'alm-2',
    title: 'CS201 Lecture Prep & Pre-reading',
    time: '08:45',
    scheduleItemId: 'sch-1',
    active: true,
    snoozeCount: 1,
    days: ['Mon', 'Wed', 'Fri'],
    type: 'timetable_sync'
  },
  {
    id: 'alm-3',
    title: 'Physics High-Yield Catch-up Sprint',
    time: '10:25',
    scheduleItemId: 'sch-2',
    active: true,
    snoozeCount: 4,
    adaptiveShiftSuggested: true,
    suggestedTime: '11:15',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    type: 'recovery_sprint'
  },
  {
    id: 'alm-4',
    title: 'Afternoon Spaced Recall Session',
    time: '12:55',
    scheduleItemId: 'sch-3',
    active: true,
    snoozeCount: 0,
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    type: 'focus_reminder'
  }
];

export const initialSeniorAdvices: SeniorAdvice[] = [
  {
    id: 'sa-1',
    courseCode: 'PHYS150',
    topicTitle: 'Faraday Law & Lenz Law',
    seniorName: 'Rachel Kim',
    seniorGrade: 'A+',
    batchYear: 'Class of 2025',
    adviceText: 'Professor Sterling ALWAYS puts a rotating loop in a non-uniform field on Midterm 1. Do not just memorize emf = -dPhi/dt; practice writing dA/dt vs dB/dt carefully!',
    keyTakeaway: 'Distinguish variable area from variable magnetic field in flux derivatives.',
    likes: 42,
    isLiked: true
  },
  {
    id: 'sa-2',
    courseCode: 'CS201',
    topicTitle: 'Dijkstra vs A* Shortest Path',
    seniorName: 'Alex Chen',
    seniorGrade: 'A',
    batchYear: 'Class of 2024',
    adviceText: 'The single most common bug in the CS201 homework is forgetting to mark nodes visited when popping from the priority queue rather than when pushing. Also remember Dijkstra fails with negative weights!',
    keyTakeaway: 'Pop-time visited marking avoids redundant edge expansions in dense graphs.',
    likes: 38,
    isLiked: false
  },
  {
    id: 'sa-3',
    courseCode: 'MATH240',
    topicTitle: 'Eigenvalues & Diagonalization',
    seniorName: 'Devon Patel',
    seniorGrade: 'A',
    batchYear: 'Class of 2025',
    adviceText: 'If a matrix has repeated eigenvalues, test if the geometric multiplicity equals algebraic multiplicity by computing nullity of (A - lambda*I). If not, it is not diagonalizable.',
    keyTakeaway: 'Always check if geometric multiplicity equals algebraic multiplicity for defective matrices.',
    likes: 29,
    isLiked: false
  }
];

export const initialClassBacklogStats: ClassBacklogStat[] = [
  {
    topicId: 'phys-t2',
    topicTitle: 'Faraday & Lenz Law Induction',
    courseCode: 'PHYS150',
    percentClassBehind: 64,
    averageCatchupHours: 3.2
  },
  {
    topicId: 'cs-t2',
    topicTitle: 'Dijkstra & A* Shortest Paths',
    courseCode: 'CS201',
    percentClassBehind: 52,
    averageCatchupHours: 2.8
  },
  {
    topicId: 'math-t2',
    topicTitle: 'Eigenvalues & Diagonalization',
    courseCode: 'MATH240',
    percentClassBehind: 58,
    averageCatchupHours: 3.5
  },
  {
    topicId: 'cs-t3',
    topicTitle: '0/1 Knapsack & Dynamic Programming',
    courseCode: 'CS201',
    percentClassBehind: 71,
    averageCatchupHours: 4.1
  }
];

export const initialFlashcards: Flashcard[] = [
  {
    id: 'fc-1',
    courseId: 'CS201',
    courseCode: 'CS201',
    topicId: 'cs-t1',
    topicTitle: 'BFS, DFS & Topological Sort',
    question: 'What is the time complexity of Kahn Algorithm for Topological Sorting on a graph G = (V, E)?',
    answer: 'O(|V| + |E|) time and O(|V|) extra space for in-degree tracking queue.',
    interval: 3,
    repetition: 2,
    easeFactor: 2.5,
    nextReviewDate: new Date().toISOString().split('T')[0],
    status: 'learning'
  },
  {
    id: 'fc-2',
    courseId: 'CS201',
    courseCode: 'CS201',
    topicId: 'cs-t2',
    topicTitle: 'Dijkstra Shortest Path',
    question: 'Why does Dijkstra algorithm fail on graphs with negative edge weights?',
    answer: 'Dijkstra greedily assumes once a vertex is finalized from the priority queue, its shortest distance is known. A negative edge later could offer a cheaper path, violating the greedy invariant.',
    interval: 5,
    repetition: 3,
    easeFactor: 2.6,
    nextReviewDate: new Date().toISOString().split('T')[0],
    status: 'learning'
  },
  {
    id: 'fc-3',
    courseId: 'MATH240',
    courseCode: 'MATH240',
    topicId: 'math-t2',
    topicTitle: 'Eigenvalues & Diagonalization',
    question: 'What is the condition for an n x n square matrix A to be diagonalizable?',
    answer: 'Matrix A must have n linearly independent eigenvectors. Equivalently, the geometric multiplicity of each eigenvalue must equal its algebraic multiplicity.',
    interval: 1,
    repetition: 1,
    easeFactor: 2.4,
    nextReviewDate: new Date().toISOString().split('T')[0],
    status: 'new'
  },
  {
    id: 'fc-4',
    courseId: 'PHYS150',
    courseCode: 'PHYS150',
    topicId: 'phys-t2',
    topicTitle: 'Faraday Law',
    question: 'State Lenz Law in terms of magnetic flux conservation.',
    answer: 'The direction of an induced current is always such that its magnetic field opposes the change in magnetic flux that produced it.',
    interval: 4,
    repetition: 2,
    easeFactor: 2.5,
    nextReviewDate: new Date().toISOString().split('T')[0],
    status: 'mastered'
  }
];

export const initialPeerPods: PeerPod[] = [
  {
    id: 'pod-algo',
    name: 'CS & Math Deep Work Pod',
    tagline: 'Strict 50-minute focused sprints with real-time accountability.',
    subjectFocus: 'Algorithms & Spectral Theory',
    memberCount: 48,
    activeNow: 7,
    badge: '⚡ High Momentum',
    members: [
      {
        id: 'm-1',
        name: 'Sarah K. (Berkeley)',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
        currentSubject: 'CS201',
        currentTask: 'Knapsack Memoization State Table',
        sessionMinutes: 42,
        isFocusing: true,
        streakDays: 18,
        backlogClearedCount: 8
      },
      {
        id: 'm-2',
        name: 'Julian V. (MIT)',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
        currentSubject: 'MATH240',
        currentTask: 'SVD Decomposition Matrix Practice',
        sessionMinutes: 28,
        isFocusing: true,
        streakDays: 24,
        backlogClearedCount: 11
      },
      {
        id: 'm-3',
        name: 'Devin C. (Stanford)',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
        currentSubject: 'PHYS150',
        currentTask: 'Lenz Law Induction Loops',
        sessionMinutes: 15,
        isFocusing: true,
        streakDays: 9,
        backlogClearedCount: 4
      }
    ]
  },
  {
    id: 'pod-quiet',
    name: 'Silent Library & Deep Flow',
    tagline: 'Pure Pomodoro 50/10 protocol. Zero distractions.',
    subjectFocus: 'All Disciplines',
    memberCount: 162,
    activeNow: 29,
    badge: '🌿 Zen Sanctuary',
    members: [
      {
        id: 'm-4',
        name: 'Aisha M. (Oxford)',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
        currentSubject: 'COG100',
        currentTask: 'Retinotopic Map Diagrams',
        sessionMinutes: 51,
        isFocusing: true,
        streakDays: 31,
        backlogClearedCount: 14
      },
      {
        id: 'm-5',
        name: 'Leo T. (Toronto)',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&auto=format&fit=crop&q=80',
        currentSubject: 'CS201',
        currentTask: 'Red-Black Tree Rotations',
        sessionMinutes: 38,
        isFocusing: true,
        streakDays: 14,
        backlogClearedCount: 6
      }
    ]
  }
];

export const initialWellbeing: WellbeingLog[] = [
  {
    id: 'wb-today',
    date: new Date().toISOString().split('T')[0],
    energyLevel: 4,
    stressLevel: 2,
    sleepHours: 7.5,
    cognitiveLoad: 'Moderate',
    burnoutRisk: 'Low',
    notes: 'Good focus in morning session after coffee. Recovered 1 overdue Physics block.',
    weeklyReflectionSummary: 'You cleared 5 backlog topics this week, up from 2 last week! Your highest momentum was in Physics induction recovery.'
  },
  {
    id: 'wb-yesterday',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    energyLevel: 3,
    stressLevel: 3,
    sleepHours: 6.5,
    cognitiveLoad: 'Heavy',
    burnoutRisk: 'Moderate',
    notes: 'Felt slight fatigue during afternoon algorithms problem set.'
  }
];

export const initialSettings: UserSettings = {
  anthropicApiKey: '',
  selectedModel: 'claude-sonnet-4-6',
  studentName: 'Maya Lin',
  university: 'UC Berkeley',
  major: 'Computer Science & Cognitive Science',
  semester: 'Junior — Spring 2026',
  dailyTargetHours: 5.0,
  preferredStartHour: '08:30',
  preferredEndHour: '21:30',
  pomodoroWorkMins: 50,
  pomodoroBreakMins: 10,
  ambientSoundDefault: 'rain',
  autoScheduleBacklog: true,
  dailyDigestTime: '08:15'
};

export const initialFocusLogs: FocusSessionLog[] = [
  {
    id: 'fl-1',
    date: new Date().toISOString().split('T')[0],
    courseId: 'CS201',
    topicTitle: 'Dynamic Programming 0/1 Knapsack',
    durationMinutes: 50,
    ambientSoundUsed: 'rain',
    completedAt: '09:50 AM'
  },
  {
    id: 'fl-2',
    date: new Date().toISOString().split('T')[0],
    courseId: 'PHYS150',
    topicTitle: 'Faraday Law & Solenoid Induction',
    durationMinutes: 50,
    ambientSoundUsed: 'binaural',
    completedAt: '11:45 AM'
  }
];

export const initialAiMessages: AiMessage[] = [
  {
    id: 'msg-init-1',
    role: 'assistant',
    content: "Hi Maya! 👋 I'm **SyncBrain**, your academic copilot. I'm actively monitoring your 4 courses, your 3 backlog items (12.5h overdue), and today's schedule.\n\nHere is your high-yield catch-up priority:\n- **PHYS150 Faraday Law** is 6 days overdue and your exam is in 10 days (20% exam weightage).\n- You have an open 45m slot at 15:45.",
    timestamp: '08:15 AM',
    actions: [
      {
        id: 'act-rebalance',
        type: 'rebalance_schedule',
        label: '⚡ AI Auto-Rebalance Today',
        description: 'Interleave high-yield Physics & CS backlog without increasing burnout.'
      },
      {
        id: 'act-explain',
        type: 'open_explain',
        label: '💡 Explain Faraday Law (Like I\'m Behind)',
        description: 'Get a friendly 2-minute catch-up primer before starting.'
      }
    ]
  }
];
