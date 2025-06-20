import type { GetUserNoticesResponse } from '../types';
import { faker } from '@faker-js/faker';
import { NOTICE_TYPES } from '../constants';

export const mockGetUserNoticesResponse = (): GetUserNoticesResponse =>
  Array.from({ length: faker.number.int({ max: 8 }) }, () => ({
    date: faker.date.past().toISOString(),
    isRead: faker.datatype.boolean(),
    noticeId: faker.number.int(),
    text: faker.lorem.sentence(3),
    type: faker.helpers.arrayElement(NOTICE_TYPES),
  }));
