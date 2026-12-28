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