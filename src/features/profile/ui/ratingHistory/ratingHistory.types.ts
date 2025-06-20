import type { RatingHistory } from "@/entities/user";
import type { DefaultProps } from "@/shared/types";

export type RatingHistoryProps = DefaultProps & {
  ratingHistory: RatingHistory[];
};
