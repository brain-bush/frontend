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
    messageBtn: React.ReactNode
  ) => {
    const btn = (
      <Space>
        <SecondaryButtonConfigProvider key="submit">
          <Button size="small" onClick={() => notificationApi.destroy()}>
            {messageBtn}
          </Button>
        </SecondaryButtonConfigProvider>
      </Space>
    );
    notificationApi.open({
      message: message,

      description: <Text>{description}</Text>,
      btn,

      // className: 'custom-class',
      style: {
        width: 500,
      },
      duration: 5,
      showProgress: true,
      pauseOnHover: true,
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
