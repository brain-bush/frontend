import type {
  LanguageId,
  ProblemDifficulty,
  ProblemForList,
  ProblemIdParams,
  ProblemResources,
  ProblemSolution,
  ProblemSolutionCheckResult,
} from '../types';
import type { UppercaseLetter } from '@/shared/types';
import type { ContestId } from '@/entities/contest';
import { faker } from '@faker-js/faker';
import { uppercaseLetters } from '@/shared/constants';
import { problemSolutionCheckResults } from './constants';
import { LANGUAGES } from '../constants';
import { encodeBase64Safe } from '@/shared/lib';

export const getMockLanguageId = (): LanguageId =>
  faker.helpers.arrayElement(
    Object.keys(LANGUAGES).map(Number) as LanguageId[]
  );

export const getMockProblemIdParams = (): ProblemIdParams => ({
  contestId: faker.number.int({ max: 100 }),
  level: faker.helpers.arrayElement(uppercaseLetters),
});

export const getMockProblemForList = (): ProblemForList => ({
  ...getMockProblemIdParams(),
  name: faker.lorem.words(3),
  difficulty: faker.number.int({ min: 1, max: 3 }) as ProblemDifficulty,
  isSolved: faker.datatype.boolean(),
  userStats: {
    bestCheckResult: faker.helpers.arrayElement(problemSolutionCheckResults),
    solvedAt: faker.date.past().toISOString(),
  },
});

export const getMockProblemResouces = (): ProblemResources => ({
  memory: faker.number.int(),
  time: faker.number.int(),
});

export const getMockProblemSolutionTests = (): ProblemSolution['tests'] => ({
  opened: Array.from({ length: 4 }, () => ({
    expect: faker.number.int().toString(),
    input: faker.number.int().toString(),
    output: faker.number.int().toString(),
    resourcesWasted: getMockProblemResouces(),
    result: getMockCodeCheckResult(),
  })),
  closed: { count: faker.number.int(), passed: faker.number.int() },
});

export const getMockCodeCheckResult = (): ProblemSolutionCheckResult =>
  faker.helpers.arrayElement(problemSolutionCheckResults);

export const getMockProblemSolution = (
  contestId: ContestId,
  problemlevel: UppercaseLetter
): ProblemSolution => ({
  contestId: contestId,
  level: problemlevel,
  date: new Date(faker.date.past().getTime() - 15000).toISOString(),
  code: encodeBase64Safe(faker.lorem.sentence()),
  languageId: getMockLanguageId(),

  result: getMockCodeCheckResult(),
  tests: getMockProblemSolutionTests(),
});
