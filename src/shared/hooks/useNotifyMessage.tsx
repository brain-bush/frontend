'use client';

import { Button, Space } from 'antd';
import { useNotification } from './useNotification';
import Text from 'antd/es/typography/Text';

export const useNotifyMessage = () => {
  const notificationApi = useNotification();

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
        <Button size="middle" onClick={() => notificationApi.destroy()}>
          {messageBtn}
        </Button>
      </Space>
    );
    notificationApi.success({
      message: message,

      description: <Text>{description}</Text>,
      btn,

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

  return { openSuccessNotification, openErrorNotification };
};
