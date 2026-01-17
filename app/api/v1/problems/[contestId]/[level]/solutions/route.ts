import type { NextRequest } from 'next/server';
import type { ProblemParamsWrapper } from '@/entities/problem';
import { mockGetProblemSolutionsResponse } from '@/entities/problem';
import type { UppercaseLetter } from '@/shared/types';

export const GET = async (
  _request: NextRequest,
  { params }: ProblemParamsWrapper
) => {
  const { contestId, level } = await params;

  return Response.json(
    mockGetProblemSolutionsResponse(
      parseInt(contestId),
      level as UppercaseLetter
    )
  );
};
