import type { CheckProblemSolutionResponse } from '../types';
import { faker } from '@faker-js/faker';
import { problemSolutionCheckResults } from './constants';
import { getMockProblemSolutionTests } from './utils';

export const mockCheckProblemSolutionResponse =
  (): CheckProblemSolutionResponse => ({
    result: faker.helpers.arrayElement(problemSolutionCheckResults),
    tests: getMockProblemSolutionTests(),
  });
