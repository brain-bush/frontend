import type { GetUserNoticesResponse, ReadUserNoticesRequest } from '../types';
import { createApi } from '@reduxjs/toolkit/query/react';
import {
  KEEP_UNUSED_DATA_FOR,
  USER_API_PATHS,
  USER_REDUCER_API_PATH,
  USER_TAGS,
} from './constants';
import { baseQuery, createApiRequest, METHODS } from '@/shared/api';
import { isProduction } from '@/shared/constants';

const USER_TAG_TYPES = Object.values(USER_TAGS);

export const userApi = createApi({
  reducerPath: USER_REDUCER_API_PATH,
  baseQuery: baseQuery,
  tagTypes: USER_TAG_TYPES,
  keepUnusedDataFor: KEEP_UNUSED_DATA_FOR,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: (builder) => ({
    getUserNotices: builder.query<GetUserNoticesResponse, void>({
      query: () =>
        createApiRequest({
          url: USER_API_PATHS.NOTICES.INDEX,
        }),
      providesTags: () => [{ type: USER_TAGS.NOTICES }],
    }),
    readUserNotices: builder.mutation<void, ReadUserNoticesRequest>({
      query: (notices) =>
        createApiRequest({
          url: USER_API_PATHS.NOTICES.INDEX,
          method: METHODS.POST,
          body: notices,
        }),
      invalidatesTags: isProduction ? [{ type: USER_TAGS.NOTICES }] : undefined,
      // оптимистический апдейт кэша getUserNotices
      onQueryStarted(_request, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          userApi.util.updateQueryData('getUserNotices', undefined, (draft) => {
            draft.forEach((notice) => {
              notice.isRead = true;
            });
          })
        );
        queryFulfilled.catch(() => patchResult.undo());
      },
    }),
  }),
});

const { readUserNotices } = userApi.endpoints;

const { useGetUserNoticesQuery } = userApi;

const readUserNoticesMutation = readUserNotices.initiate;

export { useGetUserNoticesQuery, readUserNoticesMutation };
