import { getWordWithNumber } from "@/shared/lib";
import type { ActivityStatsProps } from "./activityStats.types";
import { Flex } from "antd";
import { NO_TOTAL_SENT_TEXT } from "./activityStats.constants";
import Text from "antd/es/typography/Text";

export const ActivityStats = ({ stats }: ActivityStatsProps) => {
  const { maxSeries, totalActiveDays, totalSent } = stats;

  const totalSentWord =
    totalSent > 0
      ? getWordWithNumber(totalSent, {
          singular: "отправленное решение",
          few: "отправленных решения",
          plural: "отправленных решений",
        })
      : NO_TOTAL_SENT_TEXT;

  return (
    <Flex align="center" justify="space-between" gap={20}>
      <Text>{`${totalSentWord} за последний год`}</Text>
      <Flex align="center" justify="center" gap={15}>
        <Text>{`Всего активных дней: ${totalActiveDays}`}</Text>
        <Text>{`Максимальная серия: ${maxSeries}`}</Text>
      </Flex>
    </Flex>
  );
};
