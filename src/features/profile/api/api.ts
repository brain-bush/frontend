import type {
  GetUserContestsResponse,
  GetUserProblemsResponse,
  GetUserProfileRequest,
  GetUserProfileResponse,
} from '../types';
import { USER_TAGS, userApi } from '@/entities/user';
import { USER_PROFILE_API_PATHS } from './constants';
import { createApiRequest } from '@/shared/api';
import type { RenameKey } from '@/shared/types';

export const userProfileApi = userApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserProfile: builder.query<
      GetUserProfileResponse,
      GetUserProfileRequest
    >({
      query: (userId) =>
        createApiRequest({
          url: USER_PROFILE_API_PATHS.PROFILE(userId),
        }),
      providesTags: (_result, _error, userId) => [
        { type: USER_TAGS.USERS, id: userId },
      ],
    }),
    getUserContests: builder.query<GetUserContestsResponse, void>({
      query: () =>
        createApiRequest({
          url: USER_PROFILE_API_PATHS.CONTESTS,
        }),
      providesTags: () => [{ type: USER_TAGS.CONTESTS }],
      transformResponse: (
        raw: RenameKey<GetUserContestsResponse[number], 'contestId', 'id'>[]
      ) =>
        raw.map((rawItem) => ({
          ...rawItem,
          contestId: rawItem.id,
        })), // меняем id с бэкенда на contestId
    }),
    getUserProblems: builder.query<GetUserProblemsResponse, void>({
      query: () =>
        createApiRequest({
          url: USER_PROFILE_API_PATHS.PROBLEMS,
        }),
      providesTags: () => [{ type: USER_TAGS.CONTESTS }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetUserProfileQuery,
  useGetUserContestsQuery,
  useGetUserProblemsQuery,
} = userProfileApi;
