import type { ContestForList } from '../types';
import { faker } from '@faker-js/faker';
import { contestStatuses } from './constants';

export const getMockContestForList = (): ContestForList => {
  const contestStart = faker.date.past();
  const contestEnd = new Date(contestStart);
  contestEnd.setHours(contestEnd.getHours() + 3);

  return {
    id: faker.number.int().toString(),
    start: contestStart.toISOString(),
    end: contestEnd.toISOString(),
    status: faker.helpers.arrayElement(contestStatuses),
    name: faker.lorem.words(3),
    description: faker.lorem.sentence(),
    isUserRegistered: false,
  };
};
