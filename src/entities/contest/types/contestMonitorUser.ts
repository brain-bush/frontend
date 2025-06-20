import type { UppercaseLetter, ISODate } from "@/shared/types";

export type ContestMonitorUser = {
  nickname: string;
  avatar: string;
  problems: {
    level: UppercaseLetter;
    score: number;
    solutionDate: ISODate;
  }[];
  totalScore: number;
};
