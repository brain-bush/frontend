'use client';

import { Button, notification } from 'antd';
import { useProblemTabSearchParam } from '../ui/problemTabsPanel';
import { tabsItems } from '../ui/problemTabsPanel';
import Text from 'antd/es/typography/Text';

export const useSendProblemSolutionNotification = () => {
  const [notificationApi, contextHolder] = notification.useNotification();

  const { handleTabChange } = useProblemTabSearchParam();

  const openNotification = () => {
    notificationApi.success({
      message: 'Решение отправлено',
      description: (
        <Text>
          Отследить процесс проверки можно
          <br />
          на вкладке
          <Button
            type="link"
            size="small"
            onClick={() => {
              handleTabChange(tabsItems![1].key);
            }}>
            &quot;Отправленные решения&quot;
          </Button>
        </Text>
      ),
      showProgress: true,
      pauseOnHover: true,
    });
  };

  return { contextHolder, notificationApi, openNotification };
};
