import type { OauthLoginResponse } from '@/entities/auth';
import { faker } from '@faker-js/faker';

export const POST = () => {
  const res: OauthLoginResponse = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    nickname: faker.internet.displayName(),
    avatar: faker.image.avatar(),
  };

  return Response.json(res);
};
