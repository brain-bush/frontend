import type { ISODate } from "@/shared/types";
import type {
  LanguageId,
  ProblemIdParams,
  ProblemResources,
  ProblemSolutionCheckResult,
} from "../types";

export type ProblemSolution = ProblemIdParams & {
  date: ISODate;
  code: string;
  languageId: LanguageId;
  checkResult: ProblemSolutionCheckResult;
  resourcesWasted?: ProblemResources;
};
