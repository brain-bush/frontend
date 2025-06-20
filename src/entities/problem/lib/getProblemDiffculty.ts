import type { ProblemDifficulty } from "../types";

export const getProblemDiffculty = (
  difficultyNumber: ProblemDifficulty,
): string => {
  const difficulties = {
    1: "Easy",
    2: "Medium",
    3: "Hard",
  };

  return difficulties[difficultyNumber];
};
