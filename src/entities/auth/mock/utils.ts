import { faker } from "@faker-js/faker";

export const getMockAuthUser = () => {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    nickname: faker.internet.displayName(),
    avatar: faker.image.avatar(),
    socials: { email: faker.internet.email() },
  };
};
