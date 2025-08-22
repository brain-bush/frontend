import type { RenameKey } from '@/shared/types';
import type { GetContestResponse } from '../types';
import { faker } from '@faker-js/faker';
import { getMockContestForList } from './utils';
import { getMockProblemForList } from '@/entities/problem/mock/utils';

export const mockGetContestResponse = (): RenameKey<
  GetContestResponse,
  'contestId',
  'id'
> => ({
  ...getMockContestForList(),
  problems: Array.from({ length: faker.number.int({ min: 5, max: 12 }) }, () =>
    getMockProblemForList()
  ),
});
