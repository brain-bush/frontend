import type {
  ProblemForList,
  ProblemIdParams,
  ProblemResources,
  ProblemSolution,
  ProblemSolutionCheckResult,
} from '../types';
import type { UppercaseLetter } from '@/shared/types';
import { faker } from '@faker-js/faker';
import { uppercaseLetters } from '@/shared/constants';
import { problemSolutionCheckResults } from './constants';

export const getMockProblemIdParams = (): ProblemIdParams => ({
  contestId: faker.number.int().toString(),
  problemLevel: faker.helpers.arrayElement(uppercaseLetters),
});

export const getMockProblemForList = (): ProblemForList => ({
  ...getMockProblemIdParams(),
  name: faker.lorem.words(3),
  difficulty: faker.number.int({ min: 1, max: 3 }),
  isSolved: faker.datatype.boolean(),
});

export const getMockProblemResouces = (): ProblemResources => ({
  memory: faker.number.int(),
  time: faker.number.int(),
});

export const getMockCodeCheckResult = (): ProblemSolutionCheckResult =>
  faker.helpers.arrayElement(problemSolutionCheckResults);

export const getMockProblemSolution = (
  contestId: string,
  problemlevel: UppercaseLetter
): ProblemSolution => ({
  contestId: contestId,
  problemLevel: problemlevel,
  date: new Date(faker.date.past().getTime() - 15000).toISOString(),
  code: faker.lorem.sentence(),
  language: 'C++',
  checkResult: getMockCodeCheckResult(),
  resourcesWasted: getMockProblemResouces(),
});
