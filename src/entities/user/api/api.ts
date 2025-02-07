import { createApi } from '@reduxjs/toolkit/query/react';
import {
  KEEP_UNUSED_DATA_FOR,
  USER_REDUCER_API_PATH,
  USER_TAGS,
} from './constants';
import { baseQuery } from '@/shared/api';

const USER_TAG_TYPES = Object.values(USER_TAGS);

export const userApi = createApi({
  reducerPath: USER_REDUCER_API_PATH,
  baseQuery: baseQuery,
  tagTypes: USER_TAG_TYPES,
  keepUnusedDataFor: KEEP_UNUSED_DATA_FOR,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: () => ({}),
});
