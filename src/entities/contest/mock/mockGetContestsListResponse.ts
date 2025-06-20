import type { GetContestsListResponse } from "../types";
import { faker } from "@faker-js/faker";
import { getMockContestForList } from "./utils";

export const mockGetContestsListResponse = (): GetContestsListResponse =>
  Array.from({ length: faker.number.int({ min: 2, max: 6 }) }, () =>
    getMockContestForList(),
  );
