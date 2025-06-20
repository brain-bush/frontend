import { mockGetContestsListResponse } from '@/entities/contest';

export const GET = () => {
  return Response.json(mockGetContestsListResponse());
};
