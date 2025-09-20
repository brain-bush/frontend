import type {
  LanguageId,
  ProblemForList,
  ProblemResources,
  ProblemTest,
} from '../types';

export type Problem = ProblemForList & {
  description: string;
  tags: string[];
  restrictions: string[];
  tests: ProblemTest[];
  limits: ProblemResources;
  defaultLanguage: LanguageId;
  languages: {
    id: LanguageId;
    defaultCode: string;
  }[];
};
