import { mockGetContestResponse } from "@/entities/contest";

export const GET = () => {
  return Response.json(mockGetContestResponse());
};
