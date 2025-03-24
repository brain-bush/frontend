import type { ProblemDifficulty } from '@/entities/problem';
import type { TagProps } from 'antd';

export type ProblemDifficultyTagProps = TagProps & {
  probemDifficulty: ProblemDifficulty;
};

export type ProblemDifficultyTagMetrics = Record<
  ProblemDifficulty,
  { color: ProblemDifficultyTagProps['color']; label: string }
>;
