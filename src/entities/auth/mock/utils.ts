import { faker } from '@faker-js/faker';

export const getMockAuthUser = () => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  nickname: faker.internet.displayName(),
  avatar: faker.image.avatar(),
});
