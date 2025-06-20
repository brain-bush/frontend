import type { NextRequest } from "next/server";
import type { ProfileParamsWrapper } from "@/features/profile";
import { mockGetUserProfileResponse } from "@/features/profile";

export const GET = async (
  _request: NextRequest,
  { params }: ProfileParamsWrapper,
) => {
  const { nickname } = await params;

  return Response.json(mockGetUserProfileResponse(nickname));
};
