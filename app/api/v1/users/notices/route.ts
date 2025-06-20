import { mockGetUserNoticesResponse } from "@/entities/user";

export const GET = () => {
  return Response.json(mockGetUserNoticesResponse());
};
