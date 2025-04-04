import type { GetContestMonitorResponse } from '../types';
import { uppercaseLetters } from '@/shared/constants';
import { faker } from '@faker-js/faker';

export const mockGetContestMonitorResponse = (): GetContestMonitorResponse =>
  Array.from({ length: faker.number.int({ max: 50 }) }, () => {
    const problemLevels = Array.from(
      { length: faker.number.int({ min: 1, max: 12 }) },
      () => faker.helpers.arrayElement(uppercaseLetters)
    );

    return {
      nickname: faker.internet.displayName(),
      avatar: faker.image.avatar(),
      problems: problemLevels.map((level) => ({
        level,
        value: faker.number.int({ max: 99999 }),
        solutionDate: faker.date.past().toISOString(),
      })),
      totalProblemStats: problemLevels.map((level) => ({
        level,
        solvers: faker.number.int({ max: 9999 }),
        attempters: faker.number.int({ max: 9999 }),
      })),
    };
  });
