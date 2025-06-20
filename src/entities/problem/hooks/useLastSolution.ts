"use client";

import { useGetProblemSolutionsQuery } from "../api";
import { useProblemParams } from "./useProblemParams";

export const useLastSolution = () => {
  const { contestId, problemLevel } = useProblemParams();

  const { data: problemSolutions } = useGetProblemSolutionsQuery({
    contestId,
    problemLevel,
  });

  if (!problemSolutions || problemSolutions?.length === 0) {
    return undefined;
  }

  return problemSolutions?.at(-1);
};
