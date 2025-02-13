import type { ConfirmEmailResponse } from '@/entities/auth/types';
import { faker } from '@faker-js/faker';

export const POST = () => {
  const res: ConfirmEmailResponse = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    nickname: faker.internet.displayName(),
    avatar: faker.image.avatar(),
  };

  return Response.json(res);
};
