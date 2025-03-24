import type { GetProblemSolutionsResponse } from '../types';
import type { UppercaseLetter } from '@/shared/types';
import { faker } from '@faker-js/faker';
import { getMockProblemSolution } from './utils';

export const mockGetProblemSolutionsResponse = (
  contestId: number,
  problemlevel: UppercaseLetter
): GetProblemSolutionsResponse =>
  Array.from({ length: faker.number.int({ min: 20, max: 25 }) }, () =>
    getMockProblemSolution(contestId, problemlevel)
  );
