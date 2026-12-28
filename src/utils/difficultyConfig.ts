export type Difficulty = 'easy' | 'medium' | 'hard';

export const DIFFICULTY_LEVELS: Record<Difficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'łatwy',
  medium: 'średni',
  hard: 'trudny',
};

export function getDifficultyLevel(difficulty: Difficulty): number {
  return DIFFICULTY_LEVELS[difficulty];
}

export function getDifficultyLabel(difficulty: Difficulty): string {
  return DIFFICULTY_LABELS[difficulty];
}
