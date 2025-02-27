import type {
  CheckProblemSolutionRequest,
  CheckProblemSolutionResponse,
} from '../types';
import { createApi } from '@reduxjs/toolkit/query/react';
import { PROBLEM_REDUCER_API_PATH, PROBLEM_API_PATHS } from './constants';
import { baseQuery, BASE_WS_API_URL } from '@/shared/api';
import { joinPaths } from '@/shared/lib';

export const problemApi = createApi({
  reducerPath: PROBLEM_REDUCER_API_PATH,
  baseQuery: baseQuery,
  endpoints: (builder) => ({
    checkProblemSolution: builder.query<
      CheckProblemSolutionResponse,
      CheckProblemSolutionRequest
    >({
      queryFn: () => ({ data: {} as CheckProblemSolutionResponse }),
      async onCacheEntryAdded(
        solutionRequest,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        const ws = new WebSocket(
          joinPaths(
            BASE_WS_API_URL,
            PROBLEM_API_PATHS.PROBLEM.CHECK_SOLUTION(
              solutionRequest.contestId,
              solutionRequest.problemLevel
            )
          )
        );

        try {
          await cacheDataLoaded;

          await new Promise<WebSocket>((resolve, reject) => {
            ws.addEventListener('open', () => resolve(ws));
            ws.addEventListener('error', (error) => {
              reject(error);
              ws.close();
            });
            ws.addEventListener('message', (event) => {
              try {
                const data: CheckProblemSolutionResponse = JSON.parse(
                  event.data
                );
                updateCachedData((draft) => {
                  draft.result = data.result;
                });
              } catch (err) {
                console.error('WebSocket message parsing error:', err);
              } finally {
                ws.close();
              }
            });
          });

          ws.send(JSON.stringify(solutionRequest));
          await cacheEntryRemoved;
        } catch (error) {
          console.error('WebSocket error:', error);
        } finally {
          ws.close();
        }
      },
    }),
  }),
});

export const {
  select: selectCheckProblemSolution,
  initiate: checkProblemSolutionMutation,
} = problemApi.endpoints.checkProblemSolution;
