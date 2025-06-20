import type { ProblemForList } from "@/entities/problem";

export const getSolvedProblemsCount = (problems: ProblemForList[]) => {
  const solvedProblems = problems.filter(
    (problem) => problem.isSolved === true,
  );

  return { total: problems.length, solved: solvedProblems.length };
};
