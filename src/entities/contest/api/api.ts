import type { RenameKey } from '@/shared/types';
import type {
  GetContestsListResponse,
  GetContestResponse,
  GetContestRequest,
  RegisterUserForContestRequest,
  GetContestMonitorRequest,
  GetContestMonitorResponse,
} from '../types';
import { createApi } from '@reduxjs/toolkit/query/react';
import {
  CONTEST_REDUCER_API_PATH,
  CONTEST_API_PATHS,
  CONTEST_TAGS,
  KEEP_UNUSED_DATA_FOR,
} from './constants';
import { baseQuery, createApiRequest, METHODS } from '@/shared/api';
import { isProduction } from '@/shared/constants';

const CONTEST_TAG_TYPES = Object.values(CONTEST_TAGS);

export const contestApi = createApi({
  reducerPath: CONTEST_REDUCER_API_PATH,
  baseQuery: baseQuery,
  tagTypes: CONTEST_TAG_TYPES,
  keepUnusedDataFor: KEEP_UNUSED_DATA_FOR.GLOBAL,
  endpoints: (builder) => ({
    getContestsList: builder.query<GetContestsListResponse, void>({
      query: () => createApiRequest({ url: CONTEST_API_PATHS.CONTESTS_LIST }),
      providesTags: () => [
        {
          type: CONTEST_TAGS.CONTESTS_LIST,
        },
      ],
      transformResponse: (
        raw: RenameKey<GetContestsListResponse[number], 'contestId', 'id'>[]
      ) =>
        raw.map((rawItem) => ({
          ...rawItem,
          contestId: rawItem.id,
        })), // меняем id с бэкенда на contestId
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
      transformResponse: (
        raw: RenameKey<GetContestResponse, 'contestId', 'id'>
      ) => ({
        ...raw,
        contestId: raw.id,
      }), // меняем id с бэкенда на contestId
      keepUnusedDataFor: KEEP_UNUSED_DATA_FOR.CONTEST,
    }),
    getContestMonitor: builder.query<
      GetContestMonitorResponse,
      GetContestMonitorRequest
    >({
      query: (contestId) =>
        createApiRequest({
          url: CONTEST_API_PATHS.CONTEST.MONITOR(contestId.toString()),
        }),
      providesTags: () => [
        {
          type: CONTEST_TAGS.MONITOR,
        },
      ],
      keepUnusedDataFor: KEEP_UNUSED_DATA_FOR.MONITOR,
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
      invalidatesTags: isProduction
        ? [
            {
              type: CONTEST_TAGS.CONTESTS_LIST,
            },
          ]
        : undefined,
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

const {
  useGetContestsListQuery,
  useGetContestQuery,
  useGetContestMonitorQuery,
} = contestApi;

const { registerUserForContest } = contestApi.endpoints;

const registerUserForContestMutation = registerUserForContest.initiate;

export {
  useGetContestsListQuery,
  useGetContestQuery,
  useGetContestMonitorQuery,
  registerUserForContestMutation,
};
