import type { NextRequest } from "next/server";
import type { ProblemParamsWrapper } from "@/entities/problem";
import { mockGetProblemSolutionsResponse } from "@/entities/problem";

export const GET = async (
  _request: NextRequest,
  { params }: ProblemParamsWrapper,
) => {
  const { contestId, problemLevel } = await params;

  return Response.json(
    mockGetProblemSolutionsResponse(parseInt(contestId), problemLevel),
  );
};
