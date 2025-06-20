import { mockGetContestMonitorResponse } from '@/entities/contest';

export const GET = () => {
  return Response.json(mockGetContestMonitorResponse());
};
