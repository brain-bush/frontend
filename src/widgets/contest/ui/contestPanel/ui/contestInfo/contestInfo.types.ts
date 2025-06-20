import type { ContestForList } from "@/entities/contest";

export type ContestInfoProps = {
  info: Pick<ContestForList, "contestId" | "name" | "description">;
};
