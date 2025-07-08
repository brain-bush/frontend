import type { GetProblemResponse } from '../types';
import { faker } from '@faker-js/faker';
import {
  getMockLanguageId,
  getMockProblemForList,
  getMockProblemResouces,
} from './utils';
import { encodeBase64Safe } from '@/shared/lib';

export const mockGetProblemResponse = (): GetProblemResponse => ({
  ...getMockProblemForList(),
  description: faker.lorem.sentence({ max: 100, min: 20 }),
  acceptedLanguages: Array.from(
    new Set(
      Array.from({ length: faker.number.int({ min: 3, max: 10 }) }, () =>
        getMockLanguageId()
      )
    )
  ),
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
    languageId: getMockLanguageId(),
    code: encodeBase64Safe(faker.lorem.sentence(3)),
  },
});
