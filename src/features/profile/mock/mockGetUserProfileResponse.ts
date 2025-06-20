import type { GetUserProfileResponse } from "../types";
import { getMockUser, getMockUserMetrics } from "@/entities/user";

export const mockGetUserProfileResponse = (
  nickname: string,
): GetUserProfileResponse => ({
  user: getMockUser(nickname),
  metrics: getMockUserMetrics(),
});
