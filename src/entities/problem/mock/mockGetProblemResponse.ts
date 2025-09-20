import type { GetProblemResponse, LanguageId } from '../types';
import { faker } from '@faker-js/faker';
import {
  getMockLanguageId,
  getMockProblemForList,
  getMockProblemResouces,
} from './utils';
import { encodeBase64Safe } from '@/shared/lib';
import { LANGUAGES } from '../constants';

export const mockGetProblemResponse = (): GetProblemResponse => ({
  ...getMockProblemForList(),
  description: faker.lorem.sentence({ max: 100, min: 20 }),
  languages: (Object.keys(LANGUAGES).map(Number) as LanguageId[]).map((id) => ({
    id,
    defaultCode: encodeBase64Safe(faker.lorem.sentence({ max: 5, min: 2 })),
  })),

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
  defaultLanguage: getMockLanguageId(),
});
