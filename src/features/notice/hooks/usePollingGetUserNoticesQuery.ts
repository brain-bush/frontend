"use client";

import {
  NOTICES_POLLING_INTERVAL,
  useGetUserNoticesQuery,
} from "@/entities/user";
import { useContestParams } from "@/entities/contest";

export const usePollingGetUserNoticesQuery = () => {
  const { contestId } = useContestParams();

  const interval = contestId
    ? NOTICES_POLLING_INTERVAL.CONTEST_PAGE
    : NOTICES_POLLING_INTERVAL.OTHER_PAGES;

  const response = useGetUserNoticesQuery(undefined, {
    pollingInterval: interval,
    skipPollingIfUnfocused: true,
  });

  return response;
};
