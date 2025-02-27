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

          await new Promise<void>((resolve, reject) => {
            ws.addEventListener('open', () => resolve());
            ws.addEventListener('error', (err) => reject(err));
          });

          ws.send(JSON.stringify(solutionRequest));

          const messageHandler = (event: MessageEvent) => {
            const data: CheckProblemSolutionResponse = JSON.parse(event.data);
            updateCachedData((draft) => {
              draft.result = data.result;
            });

            ws.removeEventListener('message', messageHandler);
            ws.close();
          };

          ws.addEventListener('message', messageHandler);

          await cacheEntryRemoved;
          if (ws.readyState !== WebSocket.CLOSED) {
            ws.removeEventListener('message', messageHandler);
            ws.close();
          }
        } catch (error) {
          console.error(error);
          ws.close();
        }
      },
    }),
  }),
});
const { checkProblemSolution } = problemApi.endpoints;

const selectCheckProblemSolution = checkProblemSolution.select;
const checkProblemSolutionMutation = checkProblemSolution.initiate;

export { checkProblemSolutionMutation, selectCheckProblemSolution };
