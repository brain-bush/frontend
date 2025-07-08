'use client';

import { cloneDeep } from 'lodash';
import { useGetProblemQuery } from '../api';
import { useProblemParams } from './useProblemParams';
import { decodeBase64Safe } from '@/shared/lib';

export const useProblem = () => {
  const { contestId, level } = useProblemParams();

  const problem = useGetProblemQuery({
    contestId,
    level,
  });

  const newProblem = cloneDeep(problem);
  const { data: newData } = newProblem;
  if (newData) {
    newData.defaultCode.code = decodeBase64Safe(newData.defaultCode.code); // декодируем BASE64
  }

  return newProblem;
};
