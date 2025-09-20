import type { AuthUser } from '../types';
import { faker } from '@faker-js/faker';

export const getMockAuthUser = (): AuthUser => ({
  id: faker.number.int(),
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  nickname: faker.internet.displayName(),
  avatar: faker.image.avatar(),
  socials: { email: faker.internet.email() },
});
