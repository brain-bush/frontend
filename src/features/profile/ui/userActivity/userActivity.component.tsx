import type { UserActivityProps } from "./userActivity.types";
import { Flex } from "antd";
import { ActivityCalendar, ActivityStats } from "@/entities/user";
import { cn } from "@/shared/lib";
import styles from "./userActivity.module.scss";

export const UserActivity = ({ activity, className }: UserActivityProps) => {
  const stats = {
    maxSeries: activity.maxSeries,
    totalSent: activity.totalSent,
    totalActiveDays: activity.totalActiveDays,
  };

  return (
    <Flex
      align="center"
      vertical
      gap={20}
      className={cn(styles.container, className)}
    >
      <ActivityStats stats={stats} />
      <ActivityCalendar activities={activity.activities} />
    </Flex>
  );
};
