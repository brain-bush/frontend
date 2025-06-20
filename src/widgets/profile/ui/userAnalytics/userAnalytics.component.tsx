"use client";

import type { UserAnalyticsProps } from "./userAnalytics.types";
import { Flex } from "antd";
import {
  UserActivity,
  SolvedProblemsCount,
  RatingHistory,
  useGetUserProfileQuery,
  useProfileParams,
} from "@/features/profile";

export const UserAnalytics = ({ className }: UserAnalyticsProps) => {
  const { nickname } = useProfileParams();

  const { data, isSuccess } = useGetUserProfileQuery(nickname);

  if (!isSuccess || !data) return null;

  return (
    <Flex vertical gap="middle" className={className}>
      <Flex gap="middle">
        <SolvedProblemsCount problems={data.metrics.problems} />
        <RatingHistory ratingHistory={data.metrics.ratingHistory} />
      </Flex>

      <UserActivity activity={data.metrics.activity} />
    </Flex>
  );
};
