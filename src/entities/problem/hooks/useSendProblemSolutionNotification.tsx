"use client";

import { PROBLEM_TABS } from "../constants";
import { Button, notification } from "antd";
import { useProblemTabSearchParam } from "./useProblemTabSearchParam";
import Text from "antd/es/typography/Text";

export const useSendProblemSolutionNotification = () => {
  const [notificationApi, contextHolder] = notification.useNotification();

  const { handleTabChange } = useProblemTabSearchParam();

  const solutionsTab = PROBLEM_TABS.SOLUTIONS.key;

  const openSuccessNotification = () => {
    notificationApi.success({
      message: "Решение отправлено",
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
            }}
          >
            &quot;Отправленные решения&quot;
          </Button>
        </Text>
      ),
      showProgress: true,
      pauseOnHover: true,
    });
  };

  const openErrorNotification = (description: string) => {
    notificationApi.error({
      message: "Ошибка",
      description,
      showProgress: true,
      pauseOnHover: true,
    });
  };

  return {
    contextHolder,
    notificationApi,
    openSuccessNotification,
    openErrorNotification,
  };
};
