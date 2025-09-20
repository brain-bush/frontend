'use client';

import { useNotification } from '@/shared/hooks';
import { PROBLEM_TABS } from '../constants';
import { useProblemTabSearchParam } from './useProblemTabSearchParam';
import { Button } from 'antd';
import Text from 'antd/es/typography/Text';

export const useSendProblemSolutionNotification = () => {
  const notificationApi = useNotification();

  const { handleTabChange } = useProblemTabSearchParam();

  const solutionsTab = PROBLEM_TABS.SOLUTIONS.key;

  const openSuccessNotification = () => {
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
              handleTabChange(solutionsTab);
            }}>
            &quot;Отправленные решения&quot;
          </Button>
        </Text>
      ),
    });
  };

  const openErrorNotification = (description: string) => {
    notificationApi.error({
      message: 'Ошибка',
      description,
    });
  };

  return {
    notificationApi,
    openSuccessNotification,
    openErrorNotification,
  };
};
