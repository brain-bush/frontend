import { mockGetProblemsListResponse } from "@/entities/problem";

export const GET = () => {
  return Response.json(mockGetProblemsListResponse());
};
