import type {
  ActivityEntry,
  RatingHistory,
  User,
  UserMetrics,
  ActivityLevel,
  Activity,
  ProblemsUserMetric,
  Socials,
} from '../types';
import { faker } from '@faker-js/faker';

export const getMockUserSocials = (): Socials => ({
  github: faker.internet.url(),
  email: faker.internet.email(),
});

export const getMockUser = (nickname: string): User => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  nickname: nickname,
  avatar: faker.image.avatar(),
  rating: faker.number.int({ max: 1000 }),
  socials: getMockUserSocials(),
});

export const getMockUserRatingHistoryUserMetric = (): RatingHistory[] =>
  Array.from({ length: faker.number.int({ min: 4, max: 12 }) }, () => ({
    date: faker.date.past().toISOString(),
    value: faker.number.int({ max: 1500 }),
  }));

export const getMockUserActivities = (): ActivityEntry[] =>
  Array.from({ length: faker.number.int({ min: 4, max: 12 }) }, () => ({
    date: faker.date.past().toISOString(),
    count: faker.number.int({ max: 1000 }),
    level: faker.number.int({ min: 0, max: 4 }) as ActivityLevel,
  }));

export const getMockUserActivityStats = (): Omit<Activity, 'activities'> => ({
  totalSent: faker.number.int({ max: 1000 }),
  maxSeries: faker.number.int({ max: 1000 }),
  totalActiveDays: faker.number.int({ max: 1000 }),
});

export const getMockProblemsUserMetric = (): ProblemsUserMetric => ({
  attempts: faker.number.int({ max: 1000 }),
  total: faker.number.int({ max: 1000 }),
  totalSolved: faker.number.int({ max: 1000 }),
  easy: {
    count: faker.number.int({ max: 1000 }),
    solved: faker.number.int({ max: 1000 }),
  },
  medium: {
    count: faker.number.int({ max: 1000 }),
    solved: faker.number.int({ max: 1000 }),
  },
  hard: {
    count: faker.number.int({ max: 1000 }),
    solved: faker.number.int({ max: 1000 }),
  },
});

export const getMockUserMetrics = (): UserMetrics => ({
  ratingHistory: getMockUserRatingHistoryUserMetric(),
  problems: getMockProblemsUserMetric(),
  activity: {
    ...getMockUserActivityStats(),
    activities: getMockUserActivities(),
  },
});
