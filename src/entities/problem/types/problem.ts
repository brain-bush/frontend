import type {
  LanguageId,
  ProblemForList,
  ProblemResources,
  ProblemTest,
} from '../types';

export type Problem = ProblemForList & {
  description: string;
  acceptedLanguages: LanguageId[];
  tags: string[];
  restrictions: string[];
  tests: ProblemTest[];
  limits: ProblemResources;
  defaultCode: {
    languageId: LanguageId;
    code: string;
  };
};
