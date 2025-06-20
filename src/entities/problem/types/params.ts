import type { ParamsWrapper } from "@/shared/types";
import type { ProblemIdParams } from "./problemIdParams";

export type ProblemParams = Omit<ProblemIdParams, "contestId"> & {
  contestId: string;
};

export type ProblemParamsWrapper = ParamsWrapper<ProblemParams>;
