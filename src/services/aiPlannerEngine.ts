import {
  Course,
  Topic,
  ScheduleItem,
  BacklogItem,
  Flashcard,
  QuizQuestion,
  AiMessage,
  UserSettings,
  WellbeingLog,
  DoubtSolution,
  PendingVideo
} from '../types';
import { sendClaudeMessage } from './claudeApi';

export interface PlanContext {
  courses: Course[];
  schedule: ScheduleItem[];
  backlog: BacklogItem[];
  flashcards: Flashcard[];
  wellbeing: WellbeingLog[];
  settings: UserSettings;
  pendingVideos?: PendingVideo[];
}

export class AiPlannerEngine {
  /**
   * Generates or rebalances a daily schedule dynamically based on student state
   */
  public static generateRebalancedSchedule(
    currentSchedule: ScheduleItem[],
    backlogItems: BacklogItem[],
    dailyTargetHours: number = 5
  ): { schedule: ScheduleItem[]; reasoning: string } {
    const today = new Date().toISOString().split('T')[0];
    const updated: ScheduleItem[] = [];

    // Keep completed items
    const completed = currentSchedule.filter(s => s.completed);
    updated.push(...completed);

    // Pick top urgent backlog items to weave into the day (up to 2 quick wins)
    const quickWins = backlogItems
      .filter(b => b.quadrant === 'quick_win' || b.quadrant === 'major_project' || b.isHighYield)
      .slice(0, 2);

    let startHour = 9;
    let startMin = 0;

    if (completed.length > 0) {
      const last = completed[completed.length - 1];
      const [h, m] = last.endTime.split(':').map(Number);
      startHour = h;
      startMin = m + 15; // 15m break
      if (startMin >= 60) {
        startHour += 1;
        startMin -= 60;
      }
    }

    const pad = (n: number) => n.toString().padStart(2, '0');

    // 1. Insert high-priority pending syllabus task
    const pendingRegular = currentSchedule.filter(s => !s.completed && !s.aiGenerated);
    
    // Create new balanced blocks
    const newBlocks: { title: string; courseId?: string; duration: number; type: any; priority: any; difficulty: any; reason: string }[] = [];

    if (quickWins.length > 0) {
      const topBacklog = quickWins[0];
      newBlocks.push({
        title: `⚡ Backlog Sprint: ${topBacklog.title} (${topBacklog.courseCode})`,
        courseId: topBacklog.courseId,
        duration: Math.min(topBacklog.condensedHours ? topBacklog.condensedHours * 60 : 45, 60),
        type: 'revision',
        priority: 'urgent',
        difficulty: 'Hard',
        reason: `Urgent recovery: High syllabus weight (${topBacklog.daysOverdue} days overdue, exam in ${topBacklog.daysToExam || 10} days). Condensed to high-yield concepts.`
      });
    }

    if (pendingRegular.length > 0) {
      pendingRegular.forEach(task => {
        newBlocks.push({
          title: task.title,
          courseId: task.courseId,
          duration: Math.min(task.durationMinutes, 50),
          type: task.type,
          priority: task.priority,
          difficulty: task.difficulty || 'Medium',
          reason: 'Scheduled based on active syllabus deadlines.'
        });
      });
    } else {
      newBlocks.push({
        title: 'Active Recall & Flashcard Mastery',
        duration: 35,
        type: 'active_recall',
        priority: 'medium',
        difficulty: 'Medium',
        reason: 'Spaced repetition review to prevent memory decay.'
      });
    }

    if (quickWins.length > 1) {
      const secondBacklog = quickWins[1];
      newBlocks.push({
        title: `🎯 High-Impact Catch-up: ${secondBacklog.title}`,
        courseId: secondBacklog.courseId,
        duration: 45,
        type: 'problem_set',
        priority: 'high',
        difficulty: 'Medium',
        reason: 'Targeted problem set for backlog recovery.'
      });
    }

    // Build timeline with intelligent break insertion
    newBlocks.forEach((block, idx) => {
      const endTotalMins = startHour * 60 + startMin + block.duration;
      const endH = Math.floor(endTotalMins / 60);
      const endM = endTotalMins % 60;

      updated.push({
        id: `rebalanced-${Date.now()}-${idx}`,
        title: block.title,
        courseId: block.courseId,
        type: block.type,
        startTime: `${pad(startHour)}:${pad(startMin)}`,
        endTime: `${pad(endH)}:${pad(endM)}`,
        durationMinutes: block.duration,
        completed: false,
        priority: block.priority,
        difficulty: block.difficulty,
        date: today,
        aiGenerated: true,
        aiReasoning: block.reason,
        slotIndex: idx + completed.length
      });

      // Advance time with a 15-minute cognitive rest buffer
      const breakEndTotal = endTotalMins + (block.duration >= 45 ? 15 : 10);
      startHour = Math.floor(breakEndTotal / 60);
      startMin = breakEndTotal % 60;
    });

    const reasoning = `Prioritized Physics & CS — exam in ${quickWins[0]?.daysToExam || 10} days. Rebalanced ${newBlocks.length} study blocks totaling ${Math.round(newBlocks.reduce((acc, b) => acc + b.duration, 0) / 60 * 10) / 10}h with spaced circadian breaks.`;

    return { schedule: updated, reasoning };
  }

  /**
   * Generates a 3-Day or 7-Day Backlog Recovery Sprint Roadmap
   */
  public static generateRecoverySprint(
    backlogItems: BacklogItem[],
    dailyExtraHours: number = 1.5
  ): {
    daysRequired: number;
    dailyBlocks: { day: number; dateStr: string; focusItems: string[]; totalMins: number; strategy: string }[];
    totalHoursRecovered: number;
  } {
    const totalBacklogHours = backlogItems.reduce((acc, item) => acc + (item.condensedHours || item.estimatedHours), 0);
    const daysRequired = Math.max(1, Math.ceil(totalBacklogHours / Math.max(0.5, dailyExtraHours)));

    const dailyBlocks = [];
    const now = new Date();

    let currentItemIdx = 0;

    for (let day = 1; day <= Math.min(daysRequired, 7); day++) {
      const targetDate = new Date(now.getTime() + (day - 1) * 86400000);
      const dateStr = targetDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      
      const dayItems: string[] = [];
      let dayMins = 0;
      const targetMins = dailyExtraHours * 60;

      while (currentItemIdx < backlogItems.length && dayMins < targetMins) {
        const item = backlogItems[currentItemIdx];
        const itemMins = (item.condensedHours || item.estimatedHours) * 60;
        dayItems.push(`${item.title} (${item.courseCode}) - ${Math.round(itemMins)}m`);
        dayMins += itemMins;
        currentItemIdx++;
      }

      if (dayItems.length === 0 && backlogItems.length > 0) {
        dayItems.push(`Review & Solidify: ${backlogItems[0].title}`);
        dayMins = 45;
      }

      dailyBlocks.push({
        day,
        dateStr,
        focusItems: dayItems,
        totalMins: Math.round(dayMins),
        strategy: day === 1 
          ? 'Quick-Win blitz: High exam weight topics first.' 
          : day === 2 
          ? 'Deep Problem Sets & Active Recall.' 
          : 'Consolidation & Mock Quiz Verification.'
      });
    }

    return {
      daysRequired,
      dailyBlocks,
      totalHoursRecovered: Math.round(totalBacklogHours * 10) / 10
    };
  }

  /**
   * AI Syllabus Ingestion
   */
  public static async parseSyllabus(
    syllabusText: string,
    courseCode: string,
    apiKey?: string
  ): Promise<Topic[]> {
    if (apiKey && apiKey.trim()) {
      try {
        const prompt = `You are StudySync's Academic Syllabus Parser. Extract topics from this syllabus text for course ${courseCode}:
"${syllabusText}"

Return ONLY a valid JSON array of objects:
[
  {
    "moduleName": "Unit 1: Name",
    "title": "Topic Title",
    "estimatedHours": 3.5,
    "difficulty": "Medium",
    "weightagePercent": 15
  }
]`;

        const response = await sendClaudeMessage({
          apiKey,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.2
        });

        const jsonMatch = response.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          return parsed.map((p: any, idx: number) => ({
            id: `topic-${Date.now()}-${idx}`,
            courseId: courseCode,
            moduleName: p.moduleName || `Unit ${Math.floor(idx / 3) + 1}`,
            title: p.title || `Topic ${idx + 1}`,
            estimatedHours: p.estimatedHours || 3,
            difficulty: p.difficulty || 'Medium',
            weightagePercent: p.weightagePercent || 10,
            status: 'not_started',
            targetDate: new Date(Date.now() + (idx + 1) * 3 * 86400000).toISOString().split('T')[0]
          }));
        }
      } catch (e) {
        // fallback
      }
    }

    // Heuristic parser
    const lines = syllabusText.split('\n').filter(l => l.trim().length > 0);
    const topics: Topic[] = [];
    let currentModule = 'Module 1: Foundations';
    let count = 0;

    for (const line of lines) {
      const clean = line.replace(/^[#\-*•\d.)\s]+/, '').trim();
      if (!clean) continue;

      if (line.startsWith('#') || line.toLowerCase().includes('unit') || line.toLowerCase().includes('module')) {
        currentModule = clean;
        continue;
      }

      count++;
      topics.push({
        id: `topic-${Date.now()}-${count}`,
        courseId: courseCode,
        moduleName: currentModule,
        title: clean.slice(0, 70),
        estimatedHours: Math.floor(Math.random() * 2) + 3,
        difficulty: count % 3 === 0 ? 'Hard' : count % 2 === 0 ? 'Medium' : 'Easy',
        weightagePercent: Math.round(100 / Math.max(1, lines.length / 2)),
        status: count === 1 ? 'in_progress' : 'not_started',
        targetDate: new Date(Date.now() + count * 3 * 86400000).toISOString().split('T')[0]
      });

      if (topics.length >= 8) break;
    }

    if (topics.length === 0) {
      topics.push({
        id: `topic-${Date.now()}-1`,
        courseId: courseCode,
        moduleName: 'Module 1: Foundations',
        title: 'Core Principles & Invariants',
        estimatedHours: 3.5,
        difficulty: 'Medium',
        weightagePercent: 20,
        status: 'in_progress',
        targetDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0]
      });
    }

    return topics;
  }

  /**
   * Generates Active Recall Flashcards for a given topic
   */
  public static async generateFlashcards(
    courseCode: string,
    topicTitle: string,
    apiKey?: string
  ): Promise<Flashcard[]> {
    if (apiKey && apiKey.trim()) {
      try {
        const prompt = `Generate 4 high-yield active recall flashcards for topic "${topicTitle}" in course "${courseCode}".
Return ONLY a valid JSON array:
[
  {
    "question": "Question",
    "answer": "Concise answer",
    "codeSnippet": ""
  }
]`;

        const response = await sendClaudeMessage({
          apiKey,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3
        });

        const jsonMatch = response.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          const cards = JSON.parse(jsonMatch[0]);
          return cards.map((c: any, i: number) => ({
            id: `card-${Date.now()}-${i}`,
            courseId: courseCode,
            courseCode,
            topicId: topicTitle,
            topicTitle,
            question: c.question,
            answer: c.answer,
            codeSnippet: c.codeSnippet,
            interval: 1,
            repetition: 0,
            easeFactor: 2.5,
            nextReviewDate: new Date().toISOString().split('T')[0],
            status: 'new'
          }));
        }
      } catch (e) {
        // fallback
      }
    }

    return [
      {
        id: `card-${Date.now()}-1`,
        courseId: courseCode,
        courseCode,
        topicId: topicTitle,
        topicTitle,
        question: `What is the foundational invariant mechanism behind ${topicTitle}?`,
        answer: `It operates by establishing boundary conditions, preserving state invariants, and minimizing time/space complexity under edge cases.`,
        interval: 1,
        repetition: 0,
        easeFactor: 2.5,
        nextReviewDate: new Date().toISOString().split('T')[0],
        status: 'new'
      },
      {
        id: `card-${Date.now()}-2`,
        courseId: courseCode,
        courseCode,
        topicId: topicTitle,
        topicTitle,
        question: `What is the primary edge case or pitfall to avoid in ${topicTitle}?`,
        answer: `Applying formulas outside their domain of convergence (such as negative edge weights or non-uniform flux variations).`,
        interval: 1,
        repetition: 0,
        easeFactor: 2.5,
        nextReviewDate: new Date().toISOString().split('T')[0],
        status: 'new'
      }
    ];
  }

  /**
   * Natural Language Quick-Add Parser
   */
  public static parseQuickAdd(text: string, courses: Course[]): {
    title: string;
    type: ScheduleItem['type'];
    date: string;
    startTime: string;
    endTime: string;
    durationMinutes: number;
    courseId?: string;
    priority: ScheduleItem['priority'];
  } {
    const lower = text.toLowerCase();
    const today = new Date();
    let targetDate = new Date();

    if (lower.includes('tomorrow')) {
      targetDate = new Date(today.getTime() + 86400000);
    } else if (lower.includes('next friday')) {
      const day = today.getDay();
      const diff = (5 + 7 - day) % 7 || 7;
      targetDate = new Date(today.getTime() + diff * 86400000);
    } else if (lower.includes('next monday')) {
      const day = today.getDay();
      const diff = (1 + 7 - day) % 7 || 7;
      targetDate = new Date(today.getTime() + diff * 86400000);
    }

    let duration = 45;
    const durMatch = text.match(/(\d+)\s*(?:min|m|hour|hr|h)/i);
    if (durMatch) {
      const num = parseInt(durMatch[1]);
      if (text.toLowerCase().includes('hour') || text.toLowerCase().includes('hr')) {
        duration = num * 60;
      } else {
        duration = num;
      }
    }

    let type: ScheduleItem['type'] = 'revision';
    if (lower.includes('video') || lower.includes('watch') || lower.includes('youtube')) type = 'video_block';
    else if (lower.includes('lecture') || lower.includes('class')) type = 'lecture';
    else if (lower.includes('problem') || lower.includes('set') || lower.includes('assignment') || lower.includes('homework') || lower.includes('hw')) type = 'problem_set';
    else if (lower.includes('quiz') || lower.includes('flashcard') || lower.includes('recall')) type = 'active_recall';
    else if (lower.includes('exam') || lower.includes('midterm') || lower.includes('final')) type = 'exam_prep';
    else if (lower.includes('break') || lower.includes('rest')) type = 'break';

    let priority: ScheduleItem['priority'] = 'medium';
    if (lower.includes('urgent') || lower.includes('asap') || lower.includes('due tomorrow') || lower.includes('exam')) priority = 'urgent';
    else if (lower.includes('important') || lower.includes('high')) priority = 'high';

    // Match course
    let matchedCourseId: string | undefined = undefined;
    for (const c of courses) {
      if (lower.includes(c.code.toLowerCase()) || lower.includes(c.name.toLowerCase().split(' ')[0])) {
        matchedCourseId = c.code;
        break;
      }
    }

    let startTime = '14:00';
    if (lower.includes('morning') || lower.includes('9am')) startTime = '09:00';
    else if (lower.includes('10am')) startTime = '10:00';
    else if (lower.includes('evening') || lower.includes('5pm') || lower.includes('17:00')) startTime = '17:00';

    const [sh, sm] = startTime.split(':').map(Number);
    const endTotal = sh * 60 + sm + duration;
    const endH = Math.floor(endTotal / 60);
    const endM = endTotal % 60;
    const pad = (n: number) => n.toString().padStart(2, '0');

    return {
      title: text.replace(/(due next friday|due tomorrow|tomorrow|next monday|\d+\s*(?:mins|min|m|hours|hr|h))/gi, '').trim() || text,
      type,
      date: targetDate.toISOString().split('T')[0],
      startTime,
      endTime: `${pad(endH)}:${pad(endM)}`,
      durationMinutes: duration,
      courseId: matchedCourseId || courses[0]?.code,
      priority
    };
  }

  /**
   * AI Doubt Solver — Step-by-step conceptual reasoning
   */
  public static async solveDoubtConceptually(
    problemText: string,
    courseCode?: string,
    apiKey?: string
  ): Promise<DoubtSolution> {
    if (apiKey && apiKey.trim()) {
      try {
        const prompt = `You are StudySync's AI Doubt Solver. A student is stuck on this problem/concept in ${courseCode || 'their course'}:
"${problemText}"

Explain the underlying concept intuitively so the student learns how to think about it, not just the final answer.
Return ONLY valid JSON matching this schema:
{
  "topicTitle": "Short topic name",
  "coreConcept": "The foundational principle or invariant (2-3 sentences)",
  "stepByStepIntuition": [
    "Step 1: First intuitive mental model",
    "Step 2: Key mathematical or logical transformation",
    "Step 3: How to arrive at the solution"
  ],
  "commonPitfalls": [
    "Mistake 1 that students frequently make",
    "Mistake 2 to avoid"
  ],
  "practiceCheck": {
    "question": "A quick sanity-check question to test understanding",
    "hint": "Gentle hint",
    "answer": "Correct explanation"
  }
}`;

        const response = await sendClaudeMessage({
          apiKey,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3
        });

        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      } catch (err) {
        console.warn('Claude doubt solver fallback to local engine', err);
      }
    }

    return {
      topicTitle: problemText.length > 30 ? problemText.slice(0, 30) + '...' : problemText,
      coreConcept: `The foundational intuition relies on decomposing the system into invariant state boundaries. Rather than blindly applying formulas, identify what quantity is conserved or invariant across state transitions.`,
      stepByStepIntuition: [
        `1. **Identify the Invariant**: Look at the boundary conditions. What parameter cannot change abruptly? (e.g. magnetic flux continuity, priority queue ordering, or energy conservation).`,
        `2. **Set up the Governing Relation**: Express the rate of change as a differential or recurrence relation rather than attempting a closed form immediately.`,
        `3. **Execute the Verification**: Substitute extreme test values (e.g., zero, infinity, or empty graph) to confirm your intuition holds at the limits.`
      ],
      commonPitfalls: [
        `Confusing instantaneous state with integrated accumulation over time.`,
        `Applying a formula outside its valid region of convergence (e.g., negative edge weights in greedy shortest paths).`
      ],
      practiceCheck: {
        question: `If the input parameter is doubled, how does the system response scale?`,
        hint: `Check whether the relationship is linear, quadratic, or exponential.`,
        answer: `If the system has quadratic complexity or follows an inverse-square law, doubling the parameter scales the output by a factor of 4.`
      }
    };
  }

  /**
   * "Explain-like-I'm-behind" catch-up explainer
   */
  public static async generateExplainBehind(
    topicTitle: string,
    courseCode: string,
    daysOverdue: number,
    apiKey?: string
  ): Promise<{
    headline: string;
    quickIntuition: string;
    theThreeBigIdeas: string[];
    whatYouCanSkipForNow: string;
    firstStepToStart: string;
  }> {
    if (apiKey && apiKey.trim()) {
      try {
        const prompt = `You are StudySync's empathetic academic mentor. A student is ${daysOverdue} days behind on the topic: "${topicTitle}" in course "${courseCode}".
Write a friendly, high-yield "Explain-like-I'm-behind" catch-up guide so starting does not feel intimidating.
Return ONLY valid JSON:
{
  "headline": "Encouraging 1-sentence reassurance",
  "quickIntuition": "The 2-minute plain-English intuition of what this topic actually is",
  "theThreeBigIdeas": ["Key Idea 1", "Key Idea 2", "Key Idea 3"],
  "whatYouCanSkipForNow": "Non-essential proof/details they can safely ignore until after exams",
  "firstStepToStart": "A concrete 10-minute micro-action to get momentum right now"
}`;

        const response = await sendClaudeMessage({
          apiKey,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.4
        });

        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        }
      } catch (e) {
        // fallback
      }
    }

    return {
      headline: `You're only a short 25-minute sprint away from mastering ${topicTitle}. Take a breath — you've got this!`,
      quickIntuition: `Think of ${topicTitle} not as a mountain of formulas, but as a simple decision tree: whenever you encounter a state, you check the invariant and pick the optimal branch.`,
      theThreeBigIdeas: [
        `1. **The Core Mechanism**: How state transitions happen under standard constraints.`,
        `2. **The High-Yield Formula / Pattern**: The single relationship tested in 80% of midterm questions.`,
        `3. **The Common Edge Case**: What happens when the input is reversed or boundary conditions are met.`
      ],
      whatYouCanSkipForNow: `Skip tedious 10-page formal mathematical proofs and historical derivations. Focus exclusively on solving 2 standard homework problems.`,
      firstStepToStart: `Set a 15-minute timer, open 1 worked example, and trace each step with pen on paper without looking at the answer key.`
    };
  }

  /**
   * Notes Summarizer + Flashcards Extractor
   */
  public static async summarizeNotesAndExtractCards(
    rawText: string,
    courseCode: string,
    apiKey?: string
  ): Promise<{
    summaryBullets: string[];
    keyFormulasOrTakeaways: string[];
    flashcards: Flashcard[];
  }> {
    if (apiKey && apiKey.trim()) {
      try {
        const prompt = `You are StudySync Academic Notes Synthesizer. Condense the following rough notes from ${courseCode} into high-yield takeaways and 3 flashcards.
Notes:
"${rawText}"

Return ONLY valid JSON:
{
  "summaryBullets": ["Bullet 1", "Bullet 2", "Bullet 3"],
  "keyFormulasOrTakeaways": ["Key takeaway 1", "Key takeaway 2"],
  "flashcards": [
    {
      "question": "Question string",
      "answer": "Answer string",
      "codeSnippet": ""
    }
  ]
}`;

        const response = await sendClaudeMessage({
          apiKey,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3
        });

        const jsonMatch = response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          return {
            summaryBullets: parsed.summaryBullets || [],
            keyFormulasOrTakeaways: parsed.keyFormulasOrTakeaways || [],
            flashcards: (parsed.flashcards || []).map((fc: any, i: number) => ({
              id: `fc-sum-${Date.now()}-${i}`,
              courseId: courseCode,
              courseCode,
              topicId: 'Notes Synthesis',
              topicTitle: 'Summarized Lecture Notes',
              question: fc.question,
              answer: fc.answer,
              codeSnippet: fc.codeSnippet,
              interval: 1,
              repetition: 0,
              easeFactor: 2.5,
              nextReviewDate: new Date().toISOString().split('T')[0],
              status: 'new'
            }))
          };
        }
      } catch (e) {
        // fallback
      }
    }

    const lines = rawText.split('\n').filter(l => l.trim().length > 0);
    return {
      summaryBullets: [
        lines[0] || 'Core fundamental principles identified and categorized.',
        lines[1] || 'Invariant properties and key constraints mapped out.',
        lines[2] || 'Exam-relevant problem solving patterns highlighted.'
      ],
      keyFormulasOrTakeaways: [
        'Always verify boundary constraints before applying standard formulas.',
        'Focus on high-yield exam patterns over low-probability edge cases.'
      ],
      flashcards: [
        {
          id: `fc-sum-${Date.now()}-1`,
          courseId: courseCode,
          courseCode,
          topicId: 'Notes Synthesis',
          topicTitle: 'Summarized Notes',
          question: `What is the main takeaway from these ${courseCode} notes?`,
          answer: lines[0] || 'The primary takeaway centers on optimal state transitions and invariant bounds.',
          interval: 1,
          repetition: 0,
          easeFactor: 2.5,
          nextReviewDate: new Date().toISOString().split('T')[0],
          status: 'new'
        },
        {
          id: `fc-sum-${Date.now()}-2`,
          courseId: courseCode,
          courseCode,
          topicId: 'Notes Synthesis',
          topicTitle: 'Summarized Notes',
          question: `What common trap should you avoid in this ${courseCode} topic?`,
          answer: 'Applying formulas without confirming the prerequisite conditions (such as non-negative edge weights or uniform magnetic flux).',
          interval: 1,
          repetition: 0,
          easeFactor: 2.5,
          nextReviewDate: new Date().toISOString().split('T')[0],
          status: 'new'
        }
      ]
    };
  }

  /**
   * 5-Question AI Topic Quiz Generator
   */
  public static async generate5QuestionQuiz(
    courseCode: string,
    topicTitle: string,
    apiKey?: string
  ): Promise<QuizQuestion[]> {
    if (apiKey && apiKey.trim()) {
      try {
        const prompt = `You are StudySync Quiz Master. Generate a 5-question active recall multiple choice quiz for topic "${topicTitle}" in course "${courseCode}".
Return ONLY a valid JSON array of 5 objects:
[
  {
    "id": "q1",
    "question": "Clear conceptual question",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 0,
    "explanation": "Why this answer is correct and why other options fail"
  }
]`;

        const response = await sendClaudeMessage({
          apiKey,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3
        });

        const jsonMatch = response.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
          const arr = JSON.parse(jsonMatch[0]);
          return arr.map((q: any, idx: number) => ({
            id: `quiz-${Date.now()}-${idx}`,
            topicId: topicTitle,
            question: q.question,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation
          }));
        }
      } catch (e) {
        // fallback
      }
    }

    return [
      {
        id: `q-${Date.now()}-1`,
        topicId: topicTitle,
        question: `In ${topicTitle}, what is the primary invariant condition guaranteed under standard assumptions?`,
        options: [
          'Linear time complexity O(N) regardless of graph density',
          'Monotonic convergence of the cost function / state boundary',
          'Zero auxiliary memory consumption in recursive calls',
          'Complete immunity to degenerate edge weights'
        ],
        correctIndex: 1,
        explanation: 'Monotonic convergence ensures each state update brings the candidate solution strictly closer to the global optimum.'
      },
      {
        id: `q-${Date.now()}-2`,
        topicId: topicTitle,
        question: `When does ${topicTitle} exhibit worst-case performance degradation?`,
        options: [
          'When input elements are pre-sorted or when negative cycles exist',
          'When the memory cache is warmed up',
          'When all edge weights are identical positive integers',
          'When using a balanced binary heap priority queue'
        ],
        correctIndex: 0,
        explanation: 'Degenerate structures break greedy assumptions or cause worst-case branching factor explosion.'
      },
      {
        id: `q-${Date.now()}-3`,
        topicId: topicTitle,
        question: `Which data structure provides the optimal theoretical time bound for ${topicTitle}?`,
        options: [
          'Unordered Linked List with sequential scan',
          'Min-Heap / Fibonacci Priority Queue',
          'Simple Circular Ring Buffer',
          'Adjacency Matrix without index hashing'
        ],
        correctIndex: 1,
        explanation: 'Priority queues enable logarithmic retrieval of minimum key elements across state transitions.'
      },
      {
        id: `q-${Date.now()}-4`,
        topicId: topicTitle,
        question: `How does the 80/20 rule apply when revising ${topicTitle} before an exam?`,
        options: [
          'Memorize every footnote and historical author',
          'Master the 2 most common homework archetypes and edge cases',
          'Re-derive every mathematical theorem from first axioms',
          'Skip problem solving and only reread slides'
        ],
        correctIndex: 1,
        explanation: 'Mastering the core homework archetypes provides >80% exam readiness in a fraction of the time.'
      },
      {
        id: `q-${Date.now()}-5`,
        topicId: topicTitle,
        question: `What is the immediate consequence if boundary constraints are violated in ${topicTitle}?`,
        options: [
          'Suboptimal solutions or infinite loop recursion',
          'Automatic compiler syntax correction',
          'Improved asymptotic cache locality',
          'Guaranteed constant time execution'
        ],
        correctIndex: 0,
        explanation: 'Violating boundary assumptions breaks termination criteria and leads to incorrect answers.'
      }
    ];
  }

  /**
   * Main Conversational Copilot Handler
   */
  public static async handleChatQuery(
    userMessage: string,
    history: AiMessage[],
    context: PlanContext
  ): Promise<AiMessage> {
    const { courses, schedule, backlog, wellbeing, settings, pendingVideos = [] } = context;
    const apiKey = settings.anthropicApiKey;

    const totalBacklogHours = backlog.reduce((acc, b) => acc + (b.condensedHours || b.estimatedHours), 0);
    const completedTasksToday = schedule.filter(s => s.completed).length;
    const totalTasksToday = schedule.length;
    const latestWellbeing = wellbeing[0];

    const systemPrompt = `You are StudySync's academic assistant. You help students manage their syllabus, backlog, and deadlines. Always base your answers on the student's provided data. Keep responses short, encouraging, and actionable. When suggesting a plan, return it as a structured list, not just prose.

Student Data Context:
- Courses: ${courses.map(c => `${c.code}: ${c.name}`).join(', ')}
- Backlog: ${backlog.length} overdue topics (${totalBacklogHours}h total). Urgent: ${backlog.map(b => `${b.courseCode} ${b.title} (${b.daysOverdue}d overdue, exam in ${b.daysToExam || 10}d)`).join('; ')}
- Pending Videos: ${pendingVideos.length} videos (${pendingVideos.filter(v => v.isOverdueBacklog).length} overdue)
- Today's Schedule: ${completedTasksToday}/${totalTasksToday} blocks done.
- Energy: ${latestWellbeing?.energyLevel || 4}/5, Stress: ${latestWellbeing?.stressLevel || 2}/5.`;

    if (apiKey && apiKey.trim()) {
      try {
        const messagesPayload = history.slice(-6).map(m => ({
          role: m.role === 'assistant' ? 'assistant' as const : 'user' as const,
          content: m.content
        }));
        messagesPayload.push({ role: 'user', content: userMessage });

        const claudeReply = await sendClaudeMessage({
          apiKey,
          model: settings.selectedModel || 'claude-sonnet-4-6',
          systemPrompt,
          messages: messagesPayload,
          temperature: 0.5
        });

        const actions: AiMessage['actions'] = [];
        const lower = userMessage.toLowerCase();
        if (lower.includes('study') || lower.includes('rebalance') || lower.includes('schedule') || lower.includes('plan') || lower.includes('today') || lower.includes('1 hour')) {
          actions.push({
            id: 'act-rebalance',
            type: 'rebalance_schedule',
            label: '⚡ Add & Rebalance Today\'s Plan',
            description: 'Intelligently slots top priority backlog into today schedule.'
          });
        }
        if (lower.includes('backlog') || lower.includes('behind') || lower.includes('summarize')) {
          actions.push({
            id: 'act-sprint',
            type: 'create_sprint',
            label: '🎯 Launch Backlog Triage',
            description: 'Focus on high-yield exam topics first.'
          });
          if (backlog.length > 0) {
            actions.push({
              id: 'act-explain',
              type: 'open_explain',
              label: `💡 Explain ${backlog[0].courseCode} (Like I'm Behind)`,
              description: '2-minute friendly primer to restart without intimidation.'
            });
          }
        }
        if (lower.includes('quiz') || lower.includes('test') || lower.includes('recall')) {
          actions.push({
            id: 'act-quiz',
            type: 'generate_quiz',
            label: '🧠 Launch 5-Question Quiz',
            description: 'Gauge retention on highest weight syllabus topics.'
          });
        }

        return {
          id: `msg-${Date.now()}`,
          role: 'assistant',
          content: claudeReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions
        };
      } catch (err: any) {
        console.warn('Claude live call failed, using high-fidelity local engine', err);
      }
    }

    // High-Fidelity Context-Aware Local Fallback
    const lower = userMessage.toLowerCase();
    let reply = '';
    const actions: AiMessage['actions'] = [];

    if (lower.includes('1 hour') || lower.includes('one hour') || lower.includes('short on time') || lower.includes('most urgent')) {
      const topBacklog = backlog[0] || { title: 'Faraday Law Induction', courseCode: 'PHYS150', daysToExam: 10 };
      reply = `### ⏱️ 1-Hour High-Yield Rapid Action Plan

If you only have **1 hour today**, here is the most urgent, high-impact focus:

1. **Top Priority (45 mins):** **${topBacklog.title}** (${topBacklog.courseCode})
   - *Why:* Exam in **${topBacklog.daysToExam || 10} days** with 20% syllabus weight.
   - *Action:* Work through 2 core practice problems. Don't read the whole chapter.
2. **Active Recall Quiz (15 mins):** 5-question flashcard check to lock in formulas before your brain resets.

*Reasoning: Prioritizing ${topBacklog.courseCode} gives you the highest grade preservation per minute.*`;

      actions.push({
        id: 'act-rebalance',
        type: 'rebalance_schedule',
        label: '⚡ Add to Today\'s Plan (1-Hour Block)',
        description: 'Slots 45m problem set + 15m active recall.'
      });
      actions.push({
        id: 'act-quiz',
        type: 'generate_quiz',
        label: `🧠 Take 5-Min Quiz on ${topBacklog.courseCode}`,
        description: 'Verify your immediate understanding.'
      });
    } else if (lower.includes('what should i study') || lower.includes('study today') || lower.includes('what to do')) {
      reply = `### 📅 Recommended Study Focus for Today

Based on your active deadlines and backlog metrics:

1. **⚡ Backlog Sprint (50 mins):** **${backlog[0]?.title || 'Faraday Law & Lenz Law'}** (${backlog[0]?.courseCode || 'PHYS150'})
   - High exam yield, 6 days overdue.
2. **📚 Active Lecture/Syllabus (50 mins):** **Dynamic Programming 0/1 Knapsack** (CS201)
   - Core unit progressing on schedule.
3. **🎥 Video Concept Booster (25 mins):** **3Blue1Brown: Eigenvalues & Diagonalization** (MATH240)
   - Visual intuition to clear lingering doubts.
4. **🌿 Evening Refresh (15 mins):** Spaced repetition review + box breathing.`;

      actions.push({
        id: 'act-rebalance',
        type: 'rebalance_schedule',
        label: '⚡ Auto-Apply This Plan to Schedule',
        description: 'Populates these blocks with circadian rest periods.'
      });
    } else if (lower.includes('summarize my backlog') || lower.includes('summarize backlog') || lower.includes('backlog')) {
      reply = `### 📊 Backlog Executive Summary

You currently have **${backlog.length} topics** needing recovery (**${totalBacklogHours} total hours**):

- **🚨 ${backlog[0]?.courseCode || 'PHYS150'} — ${backlog[0]?.title || 'Faraday Law'}** (4.0h, ${backlog[0]?.daysOverdue || 6}d overdue) → Exam in **10 days**!
- **⚡ ${backlog[1]?.courseCode || 'CS201'} — ${backlog[1]?.title || 'Dijkstra Shortest Path'}** (4.0h, ${backlog[1]?.daysOverdue || 4}d overdue)
- **📐 ${backlog[2]?.courseCode || 'MATH240'} — ${backlog[2]?.title || 'Eigenvalues & Diagonalization'}** (4.5h, ${backlog[2]?.daysOverdue || 3}d overdue)

**Good News:** Condensing to high-yield core problems reduces recovery time to just **~${Math.ceil(totalBacklogHours * 0.4)} hours** total. Committing 1.5h/day clears everything in 3 days.`;

      actions.push({
        id: 'act-sprint',
        type: 'create_sprint',
        label: '🚀 Open Backlog Triage Matrix',
        description: 'See the 80/20 condensed recovery roadmap.'
      });
      if (backlog.length > 0) {
        actions.push({
          id: 'act-explain',
          type: 'open_explain',
          label: `💡 Explain ${backlog[0].title} (Like I'm Behind)`,
          description: 'Quick friendly 2-minute catch-up explainer.'
        });
      }
    } else {
      reply = `### 💡 Academic Assistant Analysis

I analyzed your academic vitals across **${courses.length} courses**:
- You have **${backlog.length} overdue topics** and **${schedule.filter(s => !s.completed).length} upcoming blocks**.
- Your academic health score is **${Math.max(65, 100 - backlog.length * 8)}/100**.

**Suggested next step:** Focus on one high-yield topic at a time with 50-minute deep work intervals and low-fi ambient audio to sustain momentum.`;

      actions.push({
        id: 'act-rebalance',
        type: 'rebalance_schedule',
        label: '⚡ Auto-Rebalance Schedule',
        description: 'Optimize today time blocks.'
      });
    }

    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: reply,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actions
    };
  }
}
