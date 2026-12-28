import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { LearningPath } from './components/LearningPath';
import { RightPanel } from './components/RightPanel';
import { INITIAL_USER_STATS, UNITS_BY_COURSE } from './data/mockData';
import type { Level, LicenseClass, NavTab, UserStats } from './types/education';
import { UnitsPanel } from './components/UnitsPanel';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';

import Store from './pages/Store';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('aprender');
  const [stats, setStats] = useState<UserStats>(INITIAL_USER_STATS);

  const handleCourseChange = (course: LicenseClass) => {
    setStats((prev) => ({ ...prev, currentCourse: course }));
  };

  const handleStartLevel = (level: Level) => {
    // Aquí conectarías tu modal o vista de quiz/preguntas
    alert(`Iniciando nivel: ${level.title}\nRecompensa: +${level.xpReward} XP`);
  };

  const changeComponent = (activeTab:NavTab) => {
    switch (activeTab) {
      case 'aprender':
        return <LearningPath
                units={UNITS_BY_COURSE[stats.currentCourse]}
                onStartLevel={handleStartLevel}
              />
      case 'unidad':
        return <UnitsPanel           
                units={UNITS_BY_COURSE[stats.currentCourse]}
                onStartLevel={handleStartLevel}
              />
      default:
        return <main className="flex-1 flex items-center justify-center p-8 text-center">
                <div className="bg-white border-2 border-slate-200 rounded-2xl p-8 max-w-md w-full">
                  <h2 className="text-2xl font-extrabold text-slate-800 capitalize mb-2">
                    {activeTab}
                  </h2>
                  <p className="text-slate-500 text-sm">
                    Esta sección está en construcción para el MVP. Vuelve a{' '}
                    <button
                      onClick={() => setActiveTab('aprender')}
                      className="text-emerald-600 font-bold underline"
                    >
                      Aprender
                    </button>{' '}
                    para continuar.
                  </p>
                </div>
              </main>
        
    }

  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
        {/* 1. Sidebar Izquierdo */}
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

        {/* 2. Contenido Central (Niveles) */}
      {/*Administración de Rutas*/}
      <Routes>
            <Route path='/' element={ 
              <LearningPath
                units={UNITS_BY_COURSE[stats.currentCourse]}
                onStartLevel={handleStartLevel}
              />
            }/>
            <Route path='/units' element={
               <UnitsPanel           
                units={UNITS_BY_COURSE[stats.currentCourse]}
                onStartLevel={handleStartLevel}
              />
            }/>

            <Route path="/store" element={
              <Store/>
            }/>

      </Routes>
        {/* {changeComponent(activeTab)} */}

        {/* 3. Panel Derecho (Vidas y Curso Actual) */}
        <RightPanel stats={stats} onChangeCourse={handleCourseChange} />

      </div>

    </BrowserRouter>

  );

}

export default App;