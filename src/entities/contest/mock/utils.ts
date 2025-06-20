import type { ContestForList } from '../types';
import { faker } from '@faker-js/faker';
import { contestStatuses } from './constants';

export const getMockContestForList = (): ContestForList => {
  const contestStart = new Date();
  contestStart.setHours(contestStart.getHours() - 3);

  const contestEnd = new Date();
  contestEnd.setHours(contestEnd.getHours() + 3);

  return {
    contestId: faker.number.int({ max: 100 }),
    start: contestStart.toISOString(),
    end: contestEnd.toISOString(),
    status: faker.helpers.arrayElement(contestStatuses),
    name: faker.lorem.words(3),
    description: faker.lorem.sentence({ max: 100, min: 20 }),
    isUserRegistered: faker.datatype.boolean(),
  };
};
