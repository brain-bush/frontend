import type { ProblemDifficultyStats } from '../../types';

export type SolvedProblemsByDifficultyProps = {
  difficulty: 'easy' | 'medium' | 'hard';
  problemProgress: ProblemDifficultyStats;
};
