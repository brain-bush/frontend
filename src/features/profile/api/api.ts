import { USER_TAGS, userApi } from '@/entities/user';
import type { GetUserProfileRequest, GetUserProfileResponse } from '../types';
import { createApiRequest, joinPaths } from '@/shared/lib';
import { USER_PROFILE_API_PATHS } from './constants';

export const userProfileApi = userApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserProfile: builder.query<
      GetUserProfileResponse,
      GetUserProfileRequest
    >({
      query: (userId) =>
        createApiRequest({
          url: joinPaths(USER_PROFILE_API_PATHS.PROFILE, userId),
        }),
      providesTags: (_result, _error, userId) => [
        { type: USER_TAGS.USERS, id: userId },
      ],
    }),
  }),
  overrideExisting: false,
});

export const { useGetUserProfileQuery } = userProfileApi;
