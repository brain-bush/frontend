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
            motionDurationFast: 'var(--transition--duration-medium)',
            motionDurationMid: 'var(--transition--duration-medium)',
            motionDurationSlow: 'var(--transition--duration-medium)',
            motionEaseInOut: 'var(--transition--function)',
            colorTextDisabled: 'var(--neutral-9)',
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
            Tabs: {
              colorBgContainer: 'var(--neutral-0)',
              horizontalMargin: '0',
              cardBg: 'var(--blue-0)',
              lineType: 'none',
              itemColor: 'var(--text)',
              itemSelectedColor: 'var(--text)',
              itemHoverColor: 'var(--text-hover)',
              itemActiveColor: 'var(--text-hover)',
            },
            Tag: {
              defaultBg: 'var(--neutral-0)',
              defaultColor: 'var(--text)',
            },
            Pagination: {
              itemBg: 'transparent',
              itemActiveBg: 'transparent',
              colorBorder: 'var(--base-blue)',
              colorPrimary: 'var(--base-blue)',
              colorPrimaryHover: 'var(--base-blue)',
            },
            Table: {
              colorBgContainer: 'var(--neutral-0)',
              colorText: 'var(--text)',
              colorBgBase: 'var(--blue-0)',
              borderColor: 'var(--blue-0)',
              headerBg: 'var(--blue-0)',
              footerBg: 'var(--blue-0)',
              rowHoverBg: 'var(--blue-1)',
            },
            DatePicker: {
              colorBgContainer: 'var(--neutral-0)',
              colorTextPlaceholder: 'var(--neutral-5)',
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
