import type { NoticeCardProps } from "./noticeCard.types";
import { Flex } from "antd";
import { NoticeTag } from "../noticeTag";
import { cn } from "@/shared/lib";
import { format } from "date-fns";
import Paragraph from "antd/es/typography/Paragraph";
import Text from "antd/es/typography/Text";
import styles from "./noticeCard.module.scss";

export const NoticeCard = ({
  notice,
  className,
  ...props
}: NoticeCardProps) => {
  const { date, isRead, text, type } = notice;

  const isTagShown = type !== "message";

  const timePart = format(new Date(date), "HH:mm");
  const datePart = format(new Date(date), "dd/MM/yy");

  return (
    <Flex
      vertical
      gap="small"
      className={cn(styles.container, className)}
      {...props}
    >
      {isTagShown && (
        <span>
          <NoticeTag type={type} />
        </span>
      )}
      <Flex gap="small" align="center" justify="space-between">
        <Paragraph className={styles.text}>{text}</Paragraph>
        <div
          className={cn(styles.readIndicator, isRead && styles.transparent)}
        />
      </Flex>
      <Flex gap="small">
        <Text type="secondary">{timePart}</Text>
        <Text type="secondary">{datePart}</Text>
      </Flex>
    </Flex>
  );
};
