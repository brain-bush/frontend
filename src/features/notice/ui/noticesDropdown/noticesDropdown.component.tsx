"use client";

import type { NoticesDropdownProps } from "./noticesDropdown.types";
import { BellOutlined } from "@ant-design/icons";
import { Dropdown, Flex } from "antd";
import { readUserNoticesMutation } from "@/entities/user";
import { NoticeList, NoticeDropdownContent } from "../../ui";
import { useCallback, useState } from "react";
import { useAppDispatch } from "@/shared/model";
import { UnreadIndicatorSvg } from "@/shared/assets";
import { cn } from "@/shared/lib";
import { usePollingGetUserNoticesQuery } from "../../hooks";
import Image from "next/image";
import styles from "./noticesDropdown.module.scss";

export const NoticesDropdown = ({
  className,
  ...props
}: NoticesDropdownProps) => {
  const dispatch = useAppDispatch();

  const { data: notices } = usePollingGetUserNoticesQuery();

  const [isOpen, setIsOpen] = useState<boolean>(false);

  const isUnreadNoticesExist =
    notices?.findIndex((notice) => notice.isRead === false) !== -1;

  const onDropdownClose = useCallback(() => {
    if (isUnreadNoticesExist) {
      dispatch(readUserNoticesMutation());
    }
  }, [dispatch, isUnreadNoticesExist]);

  const handleToggle = (flag: boolean) => {
    if (flag === false) {
      onDropdownClose();
    }
    setIsOpen(flag);
  };

  const close = () => {
    onDropdownClose();
    setIsOpen(false);
  };

  if (!notices) {
    return null;
  }

  return (
    <Dropdown
      arrow
      trigger={["click"]}
      className={cn(styles.dropdown, className)}
      placement="bottomRight"
      open={isOpen}
      onOpenChange={handleToggle}
      dropdownRender={() => (
        <NoticeDropdownContent onClose={close}>
          <NoticeList notices={notices} />
        </NoticeDropdownContent>
      )}
      {...props}
    >
      <Flex className={styles.iconWrapper}>
        <BellOutlined />
        {isUnreadNoticesExist && (
          <Image
            src={UnreadIndicatorSvg}
            alt="Уведомления не прочитаны"
            className={styles.unreadIndicator}
          />
        )}
      </Flex>
    </Dropdown>
  );
};
