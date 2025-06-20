import type { CheckProblemSolutionResponse } from "../types";
import { faker } from "@faker-js/faker";
import { problemSolutionCheckResults } from "./constants";
import { getMockProblemResouces } from "./utils";

export const mockCheckProblemSolutionResponse =
  (): CheckProblemSolutionResponse => ({
    result: faker.helpers.arrayElement(problemSolutionCheckResults),
    resourcesWasted: getMockProblemResouces(),
  });
