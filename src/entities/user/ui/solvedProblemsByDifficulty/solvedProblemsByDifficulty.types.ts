import type { ProblemDifficultyStats } from "../../types";

export type SolvedProblemsByDifficultyProps = {
  difficulty: string;
  problemProgress: ProblemDifficultyStats;
};
