import type { Unit, Level } from '../types/education';

interface UnitsPanelProps {
  units: Unit[];
  onStartLevel: (level: Level) => void;
}

export const UnitsPanel: React.FC<UnitsPanelProps> =  ({units, onStartLevel}) =>
{
    return(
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
        </section>
      ))}
    </main>
        
    )
}