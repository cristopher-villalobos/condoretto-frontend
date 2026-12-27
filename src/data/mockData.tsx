
import type { Unit, UserStats, LicenseClass } from '../types/education';

export const INITIAL_USER_STATS: UserStats = {
  lives: 2,
  maxLives: 5,
  streak: 12,
  xp: 1450,
  coins: 320,
  currentCourse: 'Clase B',
};
//Modificar bbdd de unidades
export const UNITS_BY_COURSE: Record<LicenseClass, Unit[]> = {
  'Clase B': [
    {
      id: 'unit-1',
      title: 'Unidad 1: Señalización y Normas Básicas',
      description: 'Domina las señales reglamentarias, preventivas e informativas.',
      colorClass: 'bg-blue-600',
      levels: [
        {
          id: 'l-1',
          title: 'Señales Reglamentarias',
          description: 'Pare, Ceda el Paso y límites de velocidad.',
          status: 'completed',
          xpReward: 50,
          icon: 'sign',
        },
        {
          id: 'l-2',
          title: 'Semáforos y Preferencias',
          description: 'Aprende quién tiene la prioridad en cada cruce.',
          status: 'completed',
          xpReward: 50,
          icon: 'traffic-light',
        },
        {
          id: 'l-3',
          title: 'Conducción Defensiva',
          description: 'Anticipa riesgos y mantén la distancia de seguridad.',
          status: 'active',
          xpReward: 75,
          icon: 'car',
        },
        {
          id: 'l-4',
          title: 'Mecánica Básica',
          description: 'Revisión de neumáticos, luces y fluidos.',
          status: 'locked',
          xpReward: 60,
          icon: 'car',
        },
        {
          id: 'l-5',
          title: 'Simulacro Unidad 1',
          description: 'Evaluación final para desbloquear la siguiente unidad.',
          status: 'locked',
          xpReward: 150,
          icon: 'award',
        },
      ],
    },
    {
      id: 'unit-2',
      title: 'Unidad 2: Señalización y Normas Básicas',
      description: 'Domina las señales reglamentarias, preventivas e informativas.',
      colorClass: 'bg-emerald-500',
      levels: [],
    },
    {
      id: 'unit-3',
      title: 'Unidad 3: Señalización y Normas Básicas',
      description: 'Domina las señales reglamentarias, preventivas e informativas.',
      colorClass: 'bg-emerald-500',
      levels: [],
    }
  ],
  'Clase C': [
    {
      id: 'unit-c1',
      title: 'Unidad 1: Fundamentos de Motocicletas',
      description: 'Equipamiento, postura y técnicas de frenado seguro.',
      colorClass: 'bg-amber-500',
      levels: [
        {
          id: 'lc-1',
          title: 'Equipamiento de Protección',
          description: 'Casco certificado, chaqueta, guantes y calzado.',
          status: 'active',
          xpReward: 50,
          icon: 'shield',
        },
        {
          id: 'lc-2',
          title: 'Frenado de Emergencia',
          description: 'Distribución de frenado delantero y trasero.',
          status: 'locked',
          xpReward: 80,
          icon: 'car',
        },
      ],
    },
  ],
  'Clase A': [
    {
      id: 'unit-a1',
      title: 'Unidad 1: Transporte Profesional',
      description: 'Normativa para vehículos de carga y pasajeros.',
      colorClass: 'bg-sky-500',
      levels: [
        {
          id: 'la-1',
          title: 'Tiempos de Descanso',
          description: 'Límites de conducción continua y fatiga.',
          status: 'active',
          xpReward: 60,
          icon: 'award',
        },
        {
          id: 'la-2',
          title: 'Puntos Ciegos',
          description: 'Manejo seguro de vehículos de gran tamaño.',
          status: 'locked',
          xpReward: 70,
          icon: 'shield',
        },
      ],
    },
  ],
};