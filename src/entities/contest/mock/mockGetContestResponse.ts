import type { GetContestResponse } from '../types';
import { faker } from '@faker-js/faker';
import { getMockContestForList } from './utils';
import { getMockProblemForList } from '@/entities/problem/mock/utils';

export const mockGetContestResponse = (): GetContestResponse => ({
  ...getMockContestForList(),
  problems: Array.from({ length: faker.number.int({ min: 2, max: 6 }) }, () =>
    getMockProblemForList()
  ),
});
