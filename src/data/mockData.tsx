
import type { Unit, UserStats, LicenseClass } from '../types/education';

export const INITIAL_USER_STATS: UserStats = {
  lives: 5,
  maxLives: 5,
  streak: 12,
  xp: 1450,
  coins: 320,
  currentCourse: 'Clase B',
};

export const UNITS_BY_COURSE: Record<LicenseClass, Unit[]> = {
  'Clase B': [
    {
      id: 'unit-1',
      title: 'Unidad 1: Señalización y Normas Básicas',
      description: 'Domina las señales reglamentarias, preventivas e informativas.',
      colorClass: 'bg-emerald-500',
      levels: [
        {
          id: 'l-1',
          title: 'Señales Reglamentarias',
          description: 'Pare, Ceda el Paso y límites de velocidad.',
          status: 'completed',
          xpReward: 50,
          icon: 'sign',
          questions: [
            {
              id: 'q1',
              type:'text',
              prompt: '¿Qué debes hacer frente a una señal de PARE?',
              options: [
                'Reducir la velocidad y seguir si no vienen autos.',
                'Detener completamente el vehículo y ceder el paso.',
                'Tocar la bocina y avanzar con precaución.',
              ],
              correctIndex: 1,
              explanation: 'La señal de PARE exige detención total de las ruedas antes de la línea de detención.',
            },
            {
              id: 'q2',
              type:'text',
              prompt: '¿Cuál es el límite de velocidad en zona urbana en Chile (si no hay otra señal)?',
              options: ['50 km/h', '60 km/h', '80 km/h'],
              correctIndex: 0,
              explanation: 'En zonas urbanas, la velocidad máxima permitida para vehículos livianos es de 50 km/h.',
            },
            {
              id: 'q3',
              type:'text',
              prompt: '¿Qué debe hacerse en caso de necesitar un remolque o grua en un vehiculo electrico?',
              options: ['Seguir el procedimiento especifico para el vehiculo de combustion', 'Remolcarlo con las ruedas conectadas al motor tocando el piso, para recargar la bateria', 'Utilizar un remolque de tableta', 'Lo empujo por una pendiente para que el freno regenerativo recargue las baterias'],
              correctIndex: 2,
              explanation: 'Un remolque de tableta'
            },
            {
              id: 'q4',
              type:'img',
              prompt: '¿Cual de estas piezas se encarga de frenar el vehiculo?',
              options: ['https://tse3.mm.bing.net/th/id/OIP.4Y-NFpqMz-C6PMC4ct0VxwHaE4?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', 'https://tse3.mm.bing.net/th/id/OIP.6MpqPQKqcWK8oggLQTHH-wHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', 'https://tse2.mm.bing.net/th/id/OIP.yXabYaMFdu_nSd1A5FsBDwHaEr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3'],
              correctIndex: 0,
              explanation: ''
            }
          ],
        },
        {
          id: 'l-2',
          title: 'Semáforos y Preferencias',
          description: 'Aprende quién tiene la prioridad en cada cruce.',
          status: 'completed',
          xpReward: 50,
          icon: 'traffic-light',
          questions: [
            {
              id: 'q3',
              type:'text',
              prompt: '¿Qué indica la luz amarilla fija del semáforo?',
              options: [
                'Acelerar para alcanzar a cruzar.',
                'Prevención: indica que el paso cambiará a rojo y debes detenerte si es seguro.',
                'Que tienes preferencia total sobre los peatones.',
              ],
              correctIndex: 1,
              explanation: 'La luz amarilla advierte que está a punto de encenderse la luz roja.',
            },
          ],
        },
        {
          id: 'l-3',
          title: 'Conducción Defensiva',
          description: 'Anticipa riesgos y mantén la distancia de seguridad.',
          status: 'active',
          xpReward: 75,
          icon: 'shield',
          questions: [
            {
              id: 'q4',
              type:'text',
              prompt: '¿Cuál es la regla práctica para mantener una distancia segura con el vehículo de adelante?',
              options: ['Regla de los 1 segundo', 'Regla de los 3 segundos', 'Ir lo más cerca posible'],
              correctIndex: 1,
              explanation: 'La regla de los 3 segundos te da tiempo suficiente para reaccionar y frenar.',
            },
            {
              id: 'q5',
              type:'text',
              prompt: 'Si comienza a llover y la calzada está resbaladiza, ¿qué debes hacer?',
              options: [
                'Aumentar la distancia de seguimiento y reducir la velocidad.',
                'Frenar bruscamente para probar el agarre.',
                'Mantener la misma velocidad que en seco.',
              ],
              correctIndex: 0,
              explanation: 'Con lluvia la distancia de frenado aumenta considerablemente.',
            },
          ],
        },
      ],
    },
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
          questions: [
            {
              id: 'qc1',
              type:'text',
              prompt: '¿Cuál es el elemento de seguridad obligatorio más importante al conducir motocicleta?',
              options: ['Gafas oscuras', 'Casco certificado y bien abrochado', 'Rodilleras deportivas'],
              correctIndex: 1,
              explanation: 'El casco certificado reduce drásticamente el riesgo de lesiones craneales graves.',
            },
          ],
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
          questions: [
            {
              id: 'qa1',
              type:'text',
              prompt: '¿Qué factor reduce gravemente los reflejos de un conductor profesional?',
              options: ['La fatiga y la falta de descanso', 'Usar el cinturón', 'Revisar los espejos'],
              correctIndex: 0,
              explanation: 'La somnolencia y fatiga son una de las principales causas de siniestros en ruta.',
            },
          ],
        },
      ],
    },
  ],
};