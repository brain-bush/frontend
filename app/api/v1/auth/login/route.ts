import type { LocalLoginResponse } from '@/entities/auth/types';
import { faker } from '@faker-js/faker';

export const POST = () => {
  const res: LocalLoginResponse = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    nickname: faker.internet.displayName(),
    avatar: faker.image.avatar(),
  };
  return Response.json(res);
};
