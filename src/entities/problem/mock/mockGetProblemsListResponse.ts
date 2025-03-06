import type { GetProblemsListResponse } from '../types';
import { faker } from '@faker-js/faker';
import { getMockProblemForList } from './utils';

export const mockGetProblemsListResponse = (): GetProblemsListResponse =>
  Array.from({ length: faker.number.int({ min: 2, max: 8 }) }, () =>
    getMockProblemForList()
  );
