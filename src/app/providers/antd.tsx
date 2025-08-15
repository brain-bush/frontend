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
            colorTextSecondary: 'var(--neutral-6)',
            colorText: 'var(--text)',
            colorBgElevated: 'var(--neutral-0)',
            colorIcon: 'var(--neutral-5)',
          },
          components: {
            Button: {
              defaultBg: 'transparent',
              defaultHoverBg: 'transparent',
              defaultActiveBg: 'transparent',

              defaultColor: 'var(--button-primary)',
              defaultHoverColor: 'var(--button-hover)',
              defaultActiveColor: 'var(--button-active)',

              defaultBorderColor: 'var(--button-primary)',
              defaultHoverBorderColor: 'var(--button-hover)',
              defaultActiveBorderColor: 'var(--button-active)',

              colorBgContainerDisabled: 'transparent',
              colorTextDisabled: 'var(--neutral-6)',
              borderColorDisabled: 'var(--neutral-6)',
            },
            Input: {
              colorBgContainer: 'transparent',
              colorTextPlaceholder: 'var(--neutral-5)',
              colorIcon: 'var(--neutral-5)',
            },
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
