'use client';

import type { DefaultProps } from '@/shared/types';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider, message, notification } from 'antd';
import { NotificationContext, MessageContext } from '@/shared/contexts';
import ruRU from 'antd/lib/locale/ru_RU';

export const AntdProvider = ({ children }: DefaultProps) => {
  const [messageApi, messageContextHolder] = message.useMessage();
  const [notificationApi, notificationContextHolder] =
    notification.useNotification();

  return (
    <AntdRegistry>
      <ConfigProvider
        locale={ruRU}
        theme={{
          token: {
            fontFamily: `'Inter', sans-serif`,
          },
        }}>
        <NotificationContext.Provider value={notificationApi}>
          <MessageContext.Provider value={messageApi}>
            {notificationContextHolder}
            {messageContextHolder}
            {children}
          </MessageContext.Provider>
        </NotificationContext.Provider>
      </ConfigProvider>
    </AntdRegistry>
  );
};
