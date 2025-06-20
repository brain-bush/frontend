import type { RegisterResponse } from "@/entities/auth/types";
import { faker } from "@faker-js/faker";

export const POST = () => {
  const res: RegisterResponse = {
    email: faker.internet.email(),
  };

  return Response.json(res);
};
