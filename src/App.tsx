import { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { LearningPath } from './components/LearningPath';
import { RightPanel } from './components/RightPanel';
import { LessonPage } from './pages/LessonPage';
import { INITIAL_USER_STATS, UNITS_BY_COURSE } from './data/mockData';
import type { Level, LicenseClass, NavTab, UserStats, LessonResult } from './types/education';

function HomeView({
  activeTab,
  setActiveTab,
  stats,
  onChangeCourse,
}: {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  stats: UserStats;
  onChangeCourse: (course: LicenseClass) => void;
}) {
  const navigate = useNavigate();

  const handleStartLevel = (level: Level) => {
    navigate(`/lesson/${level.id}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

      {activeTab === 'aprender' ? (
        <LearningPath
          units={UNITS_BY_COURSE[stats.currentCourse]}
          onStartLevel={handleStartLevel}
        />
      ) : (
        <main className="flex-1 flex items-center justify-center p-8 text-center">
          <div className="bg-white border-2 border-slate-200 rounded-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-extrabold text-slate-800 capitalize mb-2">
              {activeTab}
            </h2>
            <p className="text-slate-500 text-sm">
              En construcción para el MVP. Vuelve a{' '}
              <button
                onClick={() => setActiveTab('aprender')}
                className="text-emerald-600 font-bold underline"
              >
                Aprender
              </button>.
            </p>
          </div>
        </main>
      )}

      <RightPanel stats={stats} onChangeCourse={onChangeCourse} />
    </div>
  );
}

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('aprender');
  const [stats, setStats] = useState<UserStats>(INITIAL_USER_STATS);

  const handleCourseChange = (course: LicenseClass) => {
    setStats((prev) => ({ ...prev, currentCourse: course }));
  };

  const handleLoseLife = () => {
    setStats((prev) => ({ ...prev, lives: Math.max(0, prev.lives - 1) }));
  };

  const handleCompleteLesson = (result: LessonResult) => {
    setStats((prev) => ({
      ...prev,
      xp: prev.xp + result.xpEarned,
      coins: prev.coins + Math.round(result.xpEarned / 5),
    }));
  };

  const findLevelById = (id: string): Level | undefined => {
    const allUnits = Object.values(UNITS_BY_COURSE).flat();
    for (const unit of allUnits) {
      const found = unit.levels.find((lvl) => lvl.id === id);
      if (found) return found;
    }
    return undefined;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomeView
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              stats={stats}
              onChangeCourse={handleCourseChange}
            />
          }
        />
        <Route
          path="/lesson/:levelId"
          element={
            <LessonPage
              findLevelById={findLevelById}
              lives={stats.lives}
              onLoseLife={handleLoseLife}
              onCompleteLesson={handleCompleteLesson}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;