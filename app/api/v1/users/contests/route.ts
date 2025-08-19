import { mockGetContestsListResponse } from '@/entities/contest';

export const GET = async () => {
  return Response.json(mockGetContestsListResponse());
};
