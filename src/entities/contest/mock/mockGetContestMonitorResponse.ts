import type { GetContestMonitorResponse } from "../types";
import { uppercaseLetters } from "@/shared/constants";
import type { UppercaseLetter } from "@/shared/types";
import { faker } from "@faker-js/faker";

export const mockGetContestMonitorResponse = (): GetContestMonitorResponse => {
  const problemLevels = Array.from(
    { length: faker.number.int({ min: 5, max: 18 }) },
    () => faker.helpers.arrayElement(uppercaseLetters),
  );
  const problemLevelsSet = new Set<UppercaseLetter>(problemLevels);
  const problemLevelsUnique = Array.from(problemLevelsSet);

  return {
    users: Array.from({ length: faker.number.int({ max: 50 }) }, () => {
      return {
        nickname: faker.internet.displayName(),
        avatar: faker.image.avatar(),
        problems: problemLevelsUnique.map((level) => ({
          level,
          score: faker.number.int({ max: 99999 }),
          solutionDate: faker.date.past().toISOString(),
        })),
        totalScore: faker.number.int({ max: 99999 }),
      };
    }),
    problemsSummary: problemLevelsUnique.map((level) => ({
      level,
      solvers: faker.number.int({ max: 9999 }),
      attempters: faker.number.int({ max: 9999 }),
    })),
  };
};
