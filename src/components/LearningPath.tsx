import React from 'react';
import {
  Check,
  Lock,
  Car,
  Shield,
  Award,
  AlertTriangle,
  TrafficCone,
  Play,
} from 'lucide-react';

import type { Unit, Level } from '../types/education';

interface LearningPathProps {
  units: Unit[];
  onStartLevel: (level: Level) => void;
}

//Parte del codigo que obtiene el icono que se muestra en la lección
const getLevelIcon = (icon: Level['icon'], status: Level['status']) => {
  if (status === 'completed') return <Check className="w-8 h-8 stroke-[3]" />;
  if (status === 'locked') return <Lock className="w-7 h-7" />;

  switch (icon) {
    case 'sign':
      return <AlertTriangle className="w-8 h-8" />;
    case 'traffic-light':
      return <TrafficCone className="w-8 h-8" />;
    case 'shield':
      return <Shield className="w-8 h-8" />;
    case 'car':
      return <Car className="w-8 h-8" />;
    case 'award':
      return <Award className="w-8 h-8" />;
    default:
      return <Play className="w-8 h-8" />;
  }
};

// Genera el efecto serpiente/zig-zag clásico de los nodos
const getOffsetClass = (index: number) => {
  const pattern = ['translate-x-0', 'translate-x-12', 'translate-x-0', '-translate-x-12'];
  return pattern[index % pattern.length];
};

export const LearningPath: React.FC<LearningPathProps> = ({ units, onStartLevel }) => {
  return (
    <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8 pb-24">
      {units.map((unit) => (
        <section key={unit.id} className="mb-12">
          {/* Unit Header Banner */}
          <header
            className={`${unit.colorClass} text-white rounded-2xl p-5 shadow-md mb-10 flex items-center justify-between`}
          >
            <div>
              <h2 className="text-xl font-extrabold">{unit.title}</h2>
              <p className="text-white/90 text-sm mt-1">{unit.description}</p>
            </div>
          </header>

          {/* Levels Path */}
          <div className="flex flex-col items-center gap-7 relative">
            {unit.levels.map((level, index) => {
              const isCompleted = level.status === 'completed';
              const isActive = level.status === 'active';
              const isLocked = level.status === 'locked';

              const buttonStyle = isCompleted
                ? 'bg-amber-400 border-b-4 border-amber-600 text-white hover:bg-amber-300'
                : isActive
                ? 'bg-emerald-500 border-b-4 border-emerald-700 text-white hover:bg-emerald-400 ring-4 ring-emerald-200 animate-pulse'
                : 'bg-slate-200 border-b-4 border-slate-300 text-slate-400 cursor-not-allowed';

              return (
                <div
                  key={level.id}
                  className={`flex flex-col items-center transition-transform ${getOffsetClass(index)}`}
                >
                  {/* Floating badge for active level */}
                  {isActive && (
                    <div className="mb-2 px-3 py-1 bg-white border-2 border-slate-200 rounded-xl shadow-sm text-xs font-extrabold text-emerald-600 uppercase tracking-wide">
                      Empezar
                    </div>
                  )}

                  <button
                    disabled={isLocked}
                    onClick={() => onStartLevel(level)}
                    aria-label={`${level.title} - ${level.status}`}
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-all active:border-b-0 active:translate-y-1 shadow-md ${buttonStyle}`}
                  >
                    {getLevelIcon(level.icon, level.status)}
                  </button>

                  <span className="mt-2 text-sm font-bold text-slate-700 text-center max-w-[140px]">
                    {level.title}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
};