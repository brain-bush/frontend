import type { UserMetrics } from "@/entities/user";
import type { User } from "@/entities/user";

export type GetUserProfileResponse = {
  user: User;
  metrics: UserMetrics;
};
