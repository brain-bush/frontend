import type { ISODate } from '@/shared/types';
import type {
  LanguageId,
  ProblemIdParams,
  ProblemResources,
  ProblemSolutionCheckResult,
  ProblemTest,
} from '../types';

export type ProblemSolution = ProblemIdParams & {
  code: string;
  languageId: LanguageId;
  date: ISODate;

  result: ProblemSolutionCheckResult;
  tests?: {
    opened: (ProblemTest & {
      result: ProblemSolutionCheckResult;
      expect: string;
      resourcesWasted: ProblemResources;
    })[];
    closed: {
      passed: number;
      count: number;
    };
  };
};
