import type {
  GetProblemsListRequest,
  GetProblemRequest,
  GetProblemSolutionsRequest,
  CheckProblemSolutionRequest,
  GetProblemsListResponse,
  GetProblemResponse,
  GetProblemSolutionsResponse,
  CheckProblemSolutionResponse,
  ProblemSolution,
} from '../types';
import { createApi } from '@reduxjs/toolkit/query/react';
import {
  PROBLEM_REDUCER_API_PATH,
  PROBLEM_API_PATHS,
  KEEP_UNUSED_DATA_FOR,
  PROBLEM_TAGS,
} from './constants';
import { baseQuery } from '@/shared/api';
import {
  createApiRequest,
  decodeBase64Safe,
  encodeBase64Safe,
  joinPaths,
} from '@/shared/lib';
import { isProduction } from '@/shared/constants';

const PROBLEM_TAG_TYPES = Object.values(PROBLEM_TAGS);

export const problemApi = createApi({
  reducerPath: PROBLEM_REDUCER_API_PATH,
  baseQuery: baseQuery,
  keepUnusedDataFor: KEEP_UNUSED_DATA_FOR.GLOBAL,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  tagTypes: PROBLEM_TAG_TYPES,
  endpoints: (builder) => ({
    getProblem: builder.query<GetProblemResponse, GetProblemRequest>({
      query: (problemIdParams) =>
        createApiRequest({
          url: PROBLEM_API_PATHS.PROBLEM(
            problemIdParams.contestId.toString(),
            problemIdParams.level
          ),
        }),
      transformResponse: (raw: GetProblemResponse) => ({
        ...raw,
        languages: raw.languages.map((item) => ({
          ...item,
          defaultCode: decodeBase64Safe(item.defaultCode),
        })),
      }), // декодируем из base64
      providesTags: (_result, _error, problemIdParams) => [
        {
          type: PROBLEM_TAGS.PROBLEM,
          id: joinPaths(
            problemIdParams.contestId.toString(),
            problemIdParams.level
          ),
        },
      ],
      keepUnusedDataFor: KEEP_UNUSED_DATA_FOR.PROBLEM,
    }),
    getProblemsList: builder.query<
      GetProblemsListResponse,
      GetProblemsListRequest
    >({
      query: (contestId) =>
        createApiRequest({
          url: PROBLEM_API_PATHS.PROBLEMS_LIST(contestId.toString()),
        }),
      providesTags: (_result, _error, contestId) => [
        {
          type: PROBLEM_TAGS.PROBLEMS_LIST,
          id: joinPaths(contestId.toString()),
        },
      ],
      keepUnusedDataFor: KEEP_UNUSED_DATA_FOR.PROBLEMS_LIST,
    }),
    getProblemSolutions: builder.query<
      GetProblemSolutionsResponse,
      GetProblemSolutionsRequest
    >({
      query: (problemIdParams) =>
        createApiRequest({
          url: PROBLEM_API_PATHS.SOLUTIONS(
            problemIdParams.contestId.toString(),
            problemIdParams.level
          ),
        }),
      transformResponse: (raw: GetProblemSolutionsResponse) =>
        raw.map((item) => ({ ...item, code: decodeBase64Safe(item.code) })), // декодируем из base64
      providesTags: (_result, _error, problemIdParams) => [
        {
          type: PROBLEM_TAGS.PROBLEM_SOLUTIONS,
          id: joinPaths(
            problemIdParams.contestId.toString(),
            problemIdParams.level
          ),
        },
      ],
    }),
    checkProblemSolution: builder.mutation<
      CheckProblemSolutionResponse,
      CheckProblemSolutionRequest
    >({
      queryFn: () => ({ data: {} as CheckProblemSolutionResponse }),
      async onCacheEntryAdded(
        solutionRequest,
        { dispatch, cacheDataLoaded, cacheEntryRemoved }
      ) {
        // eslint-disable-next-line no-unused-vars
        const updateCache = (updater: (draft: ProblemSolution[]) => void) => {
          dispatch(
            problemApi.util.updateQueryData(
              'getProblemSolutions',
              {
                contestId: solutionRequest.contestId,
                level: solutionRequest.level,
              },
              updater
            )
          );
        };

        const findTargetSolutionIndex = (draft: ProblemSolution[]) =>
          draft.findIndex((solution) => solution.date === solutionRequest.date);

        const updateCacheWithError = () => {
          updateCache((draft) => {
            const targetSolutionIndex = findTargetSolutionIndex(draft);

            if (targetSolutionIndex !== -1) {
              draft[targetSolutionIndex].result = 'error';
            }
          });
        };

        updateCache((draft) => {
          const targetSolutionIndex = findTargetSolutionIndex(draft);

          if (targetSolutionIndex === -1) {
            const targetSolution: ProblemSolution = {
              ...solutionRequest,
              result: 'checking',
            };
            draft.push(targetSolution);
          }
        });

        const ws = new WebSocket(PROBLEM_API_PATHS.CHECK_SOLUTION_WS());
        try {
          await cacheDataLoaded;

          await new Promise<WebSocket>((resolve, reject) => {
            ws.addEventListener('open', () => resolve(ws));
            ws.addEventListener('close', () => {
              if (isProduction) {
                dispatch(
                  problemApi.util.invalidateTags([
                    {
                      type: PROBLEM_TAGS.PROBLEM_SOLUTIONS,
                      id: joinPaths(
                        solutionRequest.contestId.toString(),
                        solutionRequest.level
                      ),
                    },
                  ])
                );
              }
            });
            ws.addEventListener('error', (error) => {
              reject(error);
              ws.close();
            });
            ws.addEventListener('message', (event) => {
              try {
                const data: CheckProblemSolutionResponse = JSON.parse(
                  event.data
                );

                updateCache((draft) => {
                  const targetSolutionIndex = findTargetSolutionIndex(draft);

                  if (targetSolutionIndex !== -1) {
                    draft[targetSolutionIndex].result = data.result;
                    draft[targetSolutionIndex].tests = data.tests;
                  }
                });
              } catch (err) {
                updateCacheWithError();
                console.error('WebSocket message parsing error:', err);
              }
            });
          });

          const requestWithEncodedCode: CheckProblemSolutionRequest = {
            ...solutionRequest,
            code: encodeBase64Safe(solutionRequest.code),
          }; // кодируем код в BASE64 перед отправкой

          ws.send(JSON.stringify(requestWithEncodedCode));
          await cacheEntryRemoved;
        } catch (error) {
          updateCacheWithError();
          console.error('WebSocket error:', error);
        } finally {
          await cacheEntryRemoved;
          ws.close();
        }
      },
    }),
  }),
});

const {
  useGetProblemQuery,
  useGetProblemSolutionsQuery,
  useGetProblemsListQuery,
} = problemApi;

const { initiate: checkProblemSolutionMutation } =
  problemApi.endpoints.checkProblemSolution;

export {
  checkProblemSolutionMutation,
  useGetProblemQuery,
  useGetProblemSolutionsQuery,
  useGetProblemsListQuery,
};
