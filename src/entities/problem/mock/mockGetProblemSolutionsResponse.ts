import type { GetProblemSolutionsResponse } from '../types';
import type { UppercaseLetter } from '@/shared/types';
import { faker } from '@faker-js/faker';
import { getMockProblemSolution } from './utils';

export const mockGetProblemSolutionsResponse = (
  contestId: string,
  problemlevel: UppercaseLetter
): GetProblemSolutionsResponse =>
  Array.from({ length: faker.number.int({ min: 2, max: 8 }) }, () =>
    getMockProblemSolution(contestId, problemlevel)
  );
