import { COLORS } from './Colors';

export type DifficultyKey = 'easy' | 'medium' | 'hard';
export type GameState = 'start' | 'playing' | 'finished' | 'leaderboard';

export interface Question {
  num1: number;
  num2: number;
  operation: string;
  answer: number;
}

export interface ScoreEntry {
  score: number;
  date: string;
  id: string;
}

export interface LeaderboardData {
  easy: ScoreEntry[];
  medium: ScoreEntry[];
  hard: ScoreEntry[];
}

export interface DifficultyConfig {
  name: string;
  description: string;
  time: number;
  operations: string[];
  maxNumber: number;
  color: string;
}

export const STORAGE_KEY = '@math_trainer_scores';

export const DIFFICULTY_CONFIG: Record<DifficultyKey, DifficultyConfig> = {
  easy: {
    name: 'Lehká',
    description: 'Sčítání do 10',
    time: 60,
    operations: ['+'],
    maxNumber: 10,
    color: COLORS.green,
  },
  medium: {
    name: 'Střední',
    description: 'Sčítání a odčítání do 20',
    time: 45,
    operations: ['+', '-'],
    maxNumber: 20,
    color: COLORS.orange,
  },
  hard: {
    name: 'Těžká',
    description: 'Všechny operace do 100',
    time: 30,
    operations: ['+', '-', '×'],
    maxNumber: 100,
    color: COLORS.red,
  },
};
