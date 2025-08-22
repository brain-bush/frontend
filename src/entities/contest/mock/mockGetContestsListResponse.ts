import type { GetContestsListResponse } from '../types';
import type { RenameKey } from '@/shared/types';
import { faker } from '@faker-js/faker';
import { getMockContestForList } from './utils';

export const mockGetContestsListResponse = (): RenameKey<
  GetContestsListResponse[number],
  'contestId',
  'id'
>[] =>
  Array.from({ length: faker.number.int({ min: 2, max: 6 }) }, () =>
    getMockContestForList()
  );
