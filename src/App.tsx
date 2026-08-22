import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { StudySyncProvider, useStudySync } from './context/StudySyncContext';
import { BackgroundMesh } from './components/layout/BackgroundMesh';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { VitalsOverview } from './components/dashboard/VitalsOverview';
import { BacklogBanner } from './components/dashboard/BacklogBanner';
import { DailySchedule } from './components/dashboard/DailySchedule';
import { WeeklyAnalytics } from './components/dashboard/WeeklyAnalytics';
import { CourseGrid } from './components/syllabus/CourseGrid';
import { RecoveryMatrix } from './components/backlog/RecoveryMatrix';
import { SmartCalendar } from './components/planner/SmartCalendar';
import { PendingVideosTracker } from './components/videos/PendingVideosTracker';
import { AlarmsTracker } from './components/alarms/AlarmsTracker';
import { FocusTimer } from './components/focus/FocusTimer';
import { FlashcardDeck } from './components/flashcards/FlashcardDeck';
import { StudyLounge } from './components/peer/StudyLounge';
import { WellbeingTracker } from './components/wellbeing/WellbeingTracker';
import { CopilotDrawer } from './components/ai/CopilotDrawer';
import { DoubtSolverModal } from './components/ai/DoubtSolverModal';
import { ExplainBehindModal } from './components/backlog/ExplainBehindModal';
import { QuizArena } from './components/flashcards/QuizArena';
import { ZenModeOverlay } from './components/focus/ZenModeOverlay';
import { PersistentMusicDock } from './components/focus/PersistentMusicDock';
import { LandingHero } from './components/landing/LandingHero';
import { SettingsModal } from './components/common/SettingsModal';
import { TaskCreateModal } from './components/planner/TaskCreateModal';

const DashboardContent: React.FC = () => {
  const {
    activeTab,
    isHeroLandingView,
    isZenMode,
    isQuizArenaOpen
  } = useStudySync();
  
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const renderActiveView = () => {
    if (isHeroLandingView) {
      return <LandingHero />;
    }

    switch (activeTab) {
      case 'syllabus':
        return <CourseGrid />;
      case 'backlog':
        return <RecoveryMatrix />;
      case 'planner':
        return <SmartCalendar />;
      case 'videos':
        return <PendingVideosTracker />;
      case 'alarms':
        return <AlarmsTracker />;
      case 'focus':
        return <FocusTimer />;
      case 'flashcards':
        return <FlashcardDeck />;
      case 'peer':
        return <StudyLounge />;
      case 'wellbeing':
        return <WellbeingTracker />;
      case 'dashboard':
      default:
        return (
          <div className="space-y-6">
            <VitalsOverview />
            <BacklogBanner />
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-7">
                <DailySchedule onOpenNewTaskModal={() => setShowTaskModal(true)} />
              </div>
              <div className="xl:col-span-5">
                <WeeklyAnalytics />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-surface-950 text-slate-100 flex flex-col pb-24">
      <BackgroundMesh />
      
      {/* Top Glass Navbar */}
      <Navbar onOpenSettings={() => setShowSettingsModal(true)} />

      {/* Main Workspace Container */}
      <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 lg:px-8 py-6">
        {isHeroLandingView ? (
          <LandingHero />
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Navigation Sidebar */}
            <Sidebar />

            {/* Center Dynamic Content Area */}
            <div className="flex-1 min-w-0">
              {renderActiveView()}
            </div>
          </div>
        )}
      </main>

      {/* Persistent Bottom-Docked Audio / Mood Player */}
      <PersistentMusicDock />

      {/* AI Copilot Slide-out Drawer */}
      <CopilotDrawer />

      {/* AI Doubt-Solver Modal */}
      <DoubtSolverModal />

      {/* Explain-Like-I'm-Behind Modal */}
      <ExplainBehindModal />

      {/* 5-Question Quiz Arena Modal (when triggered from topic) */}
      {isQuizArenaOpen && <QuizArena />}

      {/* Zen Focus Mode Overlay */}
      {isZenMode && <ZenModeOverlay />}

      {/* Global Modals */}
      {showSettingsModal && <SettingsModal onClose={() => setShowSettingsModal(false)} />}
      {showTaskModal && <TaskCreateModal onClose={() => setShowTaskModal(false)} />}
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <StudySyncProvider>
        <DashboardContent />
      </StudySyncProvider>
    </ThemeProvider>
  );
}

export default App;
