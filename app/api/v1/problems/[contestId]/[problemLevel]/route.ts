import { mockGetProblemResponse } from '@/entities/problem';

export const GET = () => {
  return Response.json(mockGetProblemResponse());
};
