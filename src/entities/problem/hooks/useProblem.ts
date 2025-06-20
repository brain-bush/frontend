"use client";

import { useGetProblemQuery } from "../api";
import { useProblemParams } from "./useProblemParams";

export const useProblem = () => {
  const { contestId, problemLevel } = useProblemParams();

  const problem = useGetProblemQuery({
    contestId,
    problemLevel,
  });

  return problem;
};
