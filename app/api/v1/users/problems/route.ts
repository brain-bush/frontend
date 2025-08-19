import { mockGetProblemsListResponse } from '@/entities/problem';

export const GET = async () => {
  return Response.json(mockGetProblemsListResponse());
};
