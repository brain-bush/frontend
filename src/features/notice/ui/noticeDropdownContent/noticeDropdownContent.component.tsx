import type { NoticeDropdownContentProps } from "./noticeDropdownContent.types";
import { Button, Flex } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { cn } from "@/shared/lib";
import Title from "antd/es/typography/Title";
import styles from "./noticeDropdownContent.module.scss";

export const NoticeDropdownContent = ({
  onClose,
  children,
  className,
  ...props
}: NoticeDropdownContentProps) => {
  return (
    <Flex vertical className={cn(styles.container, className)} {...props}>
      <Flex
        gap="middle"
        justify="space-between"
        align="center"
        className={styles.header}
      >
        <Title level={3} className={styles.title}>
          Уведомления
        </Title>
        <Button type="link" onClick={onClose} className={styles.closeBtn}>
          <CloseOutlined />
        </Button>
      </Flex>
      {children}
    </Flex>
  );
};
