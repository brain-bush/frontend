import type {
  ProblemForList,
  ProblemResources,
  ProblemSolutionTest,
} from '../types';

export type Problem = ProblemForList & {
  description: string;
  acceptedLanguages: string[];
  tags: string[];
  restrictions: string[];
  tests: ProblemSolutionTest[];
  limits: ProblemResources;
  defaultCode: {
    language: string;
    code: string;
  };
};
