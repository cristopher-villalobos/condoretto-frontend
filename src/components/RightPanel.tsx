import React from 'react';
import { Heart, Gauge, SteeringWheel, Car, Bike, Bus, CheckCircle2 } from 'lucide-react';
import type { LicenseClass, UserStats } from '../types/education';



interface RightPanelProps {
  stats: UserStats;
  onChangeCourse: (course: LicenseClass) => void;
}

const COURSES: { id: LicenseClass; label: string; subtitle: string; icon: React.ReactNode }[] = [
  {
    id: 'Clase B',
    label: 'Clase B',
    subtitle: 'Automóviles particulares',
    icon: <Car className="w-5 h-5" />,
  },
  {
    id: 'Clase C',
    label: 'Clase C',
    subtitle: 'Motocicletas',
    icon: <Bike className="w-5 h-5" />,
  },
  {
    id: 'Clase A',
    label: 'Clase A',
    subtitle: 'Profesional (Carga/Pasajeros)',
    icon: <Bus className="w-5 h-5" />,
  },
];

export const RightPanel: React.FC<RightPanelProps> = ({ stats, onChangeCourse }) => {
  return (
    <aside className="w-full lg:w-80 lg:h-screen lg:sticky top-0 p-6 flex flex-col gap-6 border-l border-slate-200 bg-white">
      {/* Top Stats Bar (Lives, Streak, Coins) */}
      <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3">
        <div className="flex items-center gap-1.5 font-extrabold text-orange-500" title="Racha de días">
          <Gauge className="w-5 h-5 text-orange-500" />
          <span>{stats.streak}</span>
        </div>

        <div className="flex items-center gap-1.5 font-extrabold text-sky-500" title="Puntos">
          <SteeringWheel className="w-5 h-5 text-sky-500" />
          <span>{stats.coins}</span>
        </div>

        <div className="flex items-center gap-1.5 font-extrabold text-rose-500" title="Vidas restantes">
          <Heart className="w-5 h-5 fill-rose-500" />
          <span>
            {stats.lives}/{stats.maxLives}
          </span>
        </div>
      </div>

      {/* Lives Visual Card */}
      <div className="rounded-2xl border-2 border-slate-200 p-4">
        <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-3">
          Tus Vidas
        </h3>
        <div className="flex items-center gap-2 mb-2">
          {Array.from({ length: stats.maxLives }).map((_, i) => (
            <Heart
              key={i}
              className={`w-6 h-6 transition-transform ${
                i < stats.lives
                  ? 'text-rose-500 fill-rose-500 scale-100'
                  : 'text-slate-300 scale-90'
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-slate-500">
          {stats.lives === stats.maxLives
            ? 'Tienes todas tus vidas completas.'
            : 'Completa prácticas para recuperar vidas.'}
        </p>
      </div>

      {/* Course Selector Card */}
      <div className="rounded-2xl border-2 border-slate-200 p-4">
        <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wider mb-3">
          Curso Actual
        </h3>
        <div className="flex flex-col gap-2.5">
          {COURSES.map((course) => {
            const isSelected = stats.currentCourse === course.id;
            return (
              <button
                key={course.id}
                onClick={() => onChangeCourse(course.id)}
                className={`flex items-center justify-between p-3 rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg ${
                      isSelected ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {course.icon}
                  </div>
                  <div>
                    <div className="font-bold text-sm">{course.label}</div>
                    <div className="text-xs text-slate-500">{course.subtitle}</div>
                  </div>
                </div>
                {isSelected && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};