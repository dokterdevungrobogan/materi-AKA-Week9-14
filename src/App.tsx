import React, { useEffect, useState } from 'react';
import { HomeView } from './components/HomeView';
import { LatihanView } from './components/LatihanView';
import { MateriView } from './components/MateriView';
import { StickyPillHeader } from './components/StickyPillHeader';
import { getModuleById, MODULES } from './data/modules';
import { BoardTab, ModuleId, PersistedProgress } from './types/study';

const STORAGE_KEY = 'aka-board-progress-v1';

const DEFAULT_PROGRESS: PersistedProgress = {
  answers: {},
  completed: {},
};

function loadProgress(): PersistedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      completed: parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export const App: React.FC = () => {
  const [activeModuleId, setActiveModuleId] = useState<ModuleId | null>(null);
  const [activeTab, setActiveTab] = useState<BoardTab>('materi');
  const [progress, setProgress] = useState<PersistedProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  const handleOpenModule = (id: ModuleId) => {
    setActiveModuleId(id);
    setActiveTab('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackHome = () => {
    setActiveModuleId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeTab = (tab: BoardTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeAnswer = (questionId: string, fieldId: string, value: string) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: {
          ...(prev.answers[questionId] ?? {}),
          [fieldId]: value,
        },
      },
    }));
  };

  const handleMarkCompleted = (questionId: string, isCompleted: boolean) => {
    setProgress((prev) => ({
      ...prev,
      completed: {
        ...prev.completed,
        [questionId]: isCompleted,
      },
    }));
  };

  const handleResetQuestion = (questionId: string) => {
    setProgress((prev) => {
      const nextAnswers = { ...prev.answers };
      delete nextAnswers[questionId];
      const nextCompleted = { ...prev.completed };
      delete nextCompleted[questionId];
      return {
        answers: nextAnswers,
        completed: nextCompleted,
      };
    });
  };

  if (!activeModuleId) {
    return (
      <div className="bg-dot-grid min-h-screen">
        <HomeView
          modules={MODULES}
          progress={progress}
          onOpenModule={handleOpenModule}
        />
      </div>
    );
  }

  const activeModule = getModuleById(activeModuleId);
  const solvedCount = activeModule.questions.filter((q) => progress.completed[q.id]).length;

  return (
    <div className="bg-dot-grid min-h-screen">
      <StickyPillHeader
        boardTitle={activeModule.boardTitle}
        activeTab={activeTab}
        solvedCount={solvedCount}
        totalCount={activeModule.questions.length}
        onBackHome={handleBackHome}
        onChangeTab={handleChangeTab}
      />

      <main>
        {activeTab === 'materi' ? (
          <MateriView
            module={activeModule}
            onStartPractice={() => handleChangeTab('latihan')}
          />
        ) : (
          <LatihanView
            module={activeModule}
            progress={progress}
            onChangeAnswer={handleChangeAnswer}
            onMarkCompleted={handleMarkCompleted}
            onResetQuestion={handleResetQuestion}
          />
        )}
      </main>

      <footer className="mx-auto max-w-4xl border-t border-[#E6DAC8] px-4 py-6 text-center">
        <p className="text-xs text-[#78716C]">
          Analisis Kompleksitas Algoritma (CII2C2) — Interactive Study Board
        </p>
      </footer>
    </div>
  );
};

export default App;
