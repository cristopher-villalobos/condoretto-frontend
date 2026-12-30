export type LicenseClass = 'Clase B' | 'Clase C' | 'Clase A';
export type NavTab = 'aprender' | 'tienda' | 'perfil' | 'ajustes' | 'unidad';
export type LevelStatus = 'completed' | 'active' | 'locked';
import React from "react";

export interface Question {
  id: string;
  prompt: string;
  //2 tipos en futuras updates, img y texto
  type: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Level {
  id: string;
  title: string;
  description: string;
  status: LevelStatus;
  xpReward: number;
  icon: 'sign' | 'car' | 'shield' | 'award' | 'traffic-light';
  questions: Question[];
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

export interface LessonResult {
  levelId: string;
  xpEarned: number;
  timeSeconds: number;
  accuracy: number;
  correctCount: number;
  totalQuestions: number;
}