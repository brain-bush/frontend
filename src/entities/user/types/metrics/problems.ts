export type ProblemDifficultyStats = {
  count: number; // Общее количество проблем данной сложности
  solved: number; // Количество решенных проблем данной сложности
};

export type ProblemsUserMetric = {
  total: number; // Общее количество проблем
  totalSolved: number; // Решенные проблемы
  attempts: number; // Количество попыток
  easy: ProblemDifficultyStats; // Статистика по легким проблемам
  medium: ProblemDifficultyStats; // Статистика по средним проблемам
  hard: ProblemDifficultyStats; // Статистика по сложным проблемам
};
