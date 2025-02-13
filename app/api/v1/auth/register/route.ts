import { faker } from '@faker-js/faker';
import type { RegisterResponse } from '@/entities/auth/types';

export const POST = () => {
  const res: RegisterResponse = {
    email: faker.internet.email(),
  };

  return Response.json(res);
};
