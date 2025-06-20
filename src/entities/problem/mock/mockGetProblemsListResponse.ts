import type { GetProblemsListResponse } from "../types";
import { faker } from "@faker-js/faker";
import { getMockProblemForList } from "./utils";

export const mockGetProblemsListResponse = (): GetProblemsListResponse =>
  Array.from({ length: faker.number.int({ min: 5, max: 12 }) }, () =>
    getMockProblemForList(),
  );
