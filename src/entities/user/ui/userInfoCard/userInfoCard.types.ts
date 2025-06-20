import type { DefaultProps } from "@/shared/types";
import type { User } from "../../types";

export type UserInfoCardProps = DefaultProps & {
  user: User;
};
