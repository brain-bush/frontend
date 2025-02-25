import type { GetUserProfileRequest, GetUserProfileResponse } from '../types';
import { USER_TAGS, userApi } from '@/entities/user';
import { USER_PROFILE_API_PATHS } from './constants';
import { createApiRequest } from '@/shared/api';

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
  }),
  overrideExisting: false,
});

export const { useGetUserProfileQuery } = userProfileApi;
