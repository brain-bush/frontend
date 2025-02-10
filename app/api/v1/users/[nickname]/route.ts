import type {
  GetUserProfileResponse,
  ProfileParamsWrapper,
} from '@/features/profile';
import type { ActivityLevel } from '@/entities/user/types/metrics';
import { faker } from '@faker-js/faker';
import type { NextRequest } from 'next/server';

export const GET = async (
  _request: NextRequest,
  { params }: ProfileParamsWrapper
) => {
  const { nickname } = await params;

  const res: GetUserProfileResponse = {
    user: {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      nickname: nickname,
      avatar: faker.image.avatar(),
      rating: faker.number.int({ max: 1000 }),
      socials: {
        github: faker.internet.url(),
        email: faker.internet.email(),
      },
    },
    metrics: {
      ratingHistory: [
        {
          date: faker.date.past().toISOString(),
          value: faker.number.int({ max: 1000 }),
        },
        {
          date: faker.date.past().toISOString(),
          value: faker.number.int({ max: 1000 }),
        },
      ],
      problems: {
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
      },
      activity: {
        totalSent: faker.number.int({ max: 1000 }),
        maxSeries: faker.number.int({ max: 1000 }),
        totalActiveDays: faker.number.int({ max: 1000 }),
        activities: [
          {
            date: faker.date.past().toISOString(),
            count: faker.number.int({ max: 1000 }),
            level: faker.number.int({ min: 0, max: 4 }) as ActivityLevel,
          },
          {
            date: faker.date.past().toISOString(),
            count: faker.number.int({ max: 1000 }),
            level: faker.number.int({ min: 0, max: 4 }) as ActivityLevel,
          },
        ],
      },
    },
  };

  return Response.json(res);
};
