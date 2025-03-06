import type { GetProblemResponse } from '../types';
import { faker } from '@faker-js/faker';
import { getMockProblemForList, getMockProblemResouces } from './utils';

export const mockGetProblemResponse = (): GetProblemResponse => ({
  ...getMockProblemForList(),
  description: faker.lorem.sentence(),
  acceptedLanguages: ['C++', 'Python'],
  tags: Array.from({ length: faker.number.int({ min: 0, max: 10 }) }, () =>
    faker.lorem.word()
  ),
  restrictions: Array.from(
    { length: faker.number.int({ min: 0, max: 4 }) },
    () => faker.lorem.word(3)
  ),
  tests: Array.from({ length: faker.number.int({ min: 0, max: 10 }) }, () => ({
    input: faker.number.int().toString(),
    output: faker.number.int().toString(),
  })),
  limits: getMockProblemResouces(),
  defaultCode: {
    language: 'C++',
    code: faker.lorem.sentence(3),
  },
});
