export type LicenseClass = 'Clase B' | 'Clase C' | 'Clase A';

export type NavTab = 'aprender' | 'tienda' | 'perfil' | 'ajustes' | 'unidad';

export type LevelStatus = 'completed' | 'active' | 'locked';

export interface Level {
  id: string;
  title: string;
  description: string;
  status: LevelStatus;
  xpReward: number;
  icon: 'sign' | 'car' | 'shield' | 'award' | 'traffic-light';
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  colorClass: string;
  levels: Level[];
}

export interface UserStats {
  lives: number;
  maxLives: number;
  streak: number;
  xp: number;
  coins: number;
  currentCourse: LicenseClass;
}


