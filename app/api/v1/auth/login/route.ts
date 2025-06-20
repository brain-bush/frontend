import { getMockAuthUser } from '@/entities/auth';

export const POST = () => {
  return Response.json(getMockAuthUser());
};
