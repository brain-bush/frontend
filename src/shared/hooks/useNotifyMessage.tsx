'use client';

import { Button, notification, Space } from 'antd';
import Text from 'antd/es/typography/Text';
import React from 'react';
import { SecondaryButtonConfigProvider } from '../providers';

export const useNotifyMessage = () => {
  const [notificationApi, contextHolder] = notification.useNotification();

  const openSuccessNotification = (
    message: React.ReactNode,
    description: React.ReactNode,
    messageBtn: React.ReactNode,
    duration: number = 5,
    showProgress: boolean = true,
    pauseOnHover: boolean = true
  ) => {
    const btn = (
      <Space>
        <SecondaryButtonConfigProvider key="submit">
          <Button size="middle" onClick={() => notificationApi.destroy()}>
            {messageBtn}
          </Button>
        </SecondaryButtonConfigProvider>
      </Space>
    );
    notificationApi.success({
      message: message,

      description: <Text>{description}</Text>,
      btn,

      // className: 'custom-class',
      style: {
        width: 500,
      },
      duration,
      showProgress,
      pauseOnHover,
    });
  };

  const openErrorNotification = (description: string) => {
    notificationApi.error({
      message: 'Ошибка',
      description,
      showProgress: true,
      pauseOnHover: true,
    });
  };

  return { openSuccessNotification, openErrorNotification, contextHolder };
};
