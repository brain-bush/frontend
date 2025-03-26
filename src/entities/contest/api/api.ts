import type {
  GetContestsListResponse,
  GetContestResponse,
  GetContestRequest,
  RegisterUserForContestRequest,
} from '../types';
import { createApi } from '@reduxjs/toolkit/query/react';
import {
  CONTEST_REDUCER_API_PATH,
  CONTEST_API_PATHS,
  CONTEST_TAGS,
} from './constants';
import { baseQuery, createApiRequest, METHODS } from '@/shared/api';

const CONTEST_TAG_TYPES = Object.values(CONTEST_TAGS);

export const contestApi = createApi({
  reducerPath: CONTEST_REDUCER_API_PATH,
  baseQuery: baseQuery,
  tagTypes: CONTEST_TAG_TYPES,
  endpoints: (builder) => ({
    getContestsList: builder.query<GetContestsListResponse, void>({
      query: () => createApiRequest({ url: CONTEST_API_PATHS.CONTESTS_LIST }),
      providesTags: () => [
        {
          type: CONTEST_TAGS.CONTESTS_LIST,
        },
      ],
    }),
    getContest: builder.query<GetContestResponse, GetContestRequest>({
      query: (contestId) =>
        createApiRequest({
          url: CONTEST_API_PATHS.CONTEST.INDEX(contestId.toString()),
        }),
      providesTags: () => [
        {
          type: CONTEST_TAGS.CONTEST,
        },
      ],
    }),
    registerUserForContest: builder.mutation<
      void,
      RegisterUserForContestRequest
    >({
      query: (contestId) =>
        createApiRequest({
          url: CONTEST_API_PATHS.CONTEST.REGISTER_USER(contestId.toString()),
          method: METHODS.POST,
        }),
      // закомментировать если данные моковые
      invalidatesTags: () => [
        {
          type: CONTEST_TAGS.CONTESTS_LIST,
        },
      ],
      // закомментировать если данные моковые
      onQueryStarted(contestId, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          contestApi.util.updateQueryData(
            'getContestsList',
            undefined,
            (draft) => {
              const contest = draft.find(
                (draftContest) => draftContest.contestId === contestId
              );
              if (contest) {
                contest.isUserRegistered = true;
              }
            }
          )
        );
        queryFulfilled.catch(patchResult.undo);
      },
    }),
  }),
});

const { useGetContestQuery, useGetContestsListQuery } = contestApi;

const { registerUserForContest } = contestApi.endpoints;

const registerUserForContestMutation = registerUserForContest.initiate;

export {
  useGetContestQuery,
  useGetContestsListQuery,
  registerUserForContestMutation,
};
