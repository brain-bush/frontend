import { faker } from '@faker-js/faker';
import type { AuthUser } from '../types';

export const getMockAuthUser = (): AuthUser => {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    nickname: faker.internet.displayName(),
    avatar: faker.image.avatar(),
    socials: { email: faker.internet.email() },
  };
};
