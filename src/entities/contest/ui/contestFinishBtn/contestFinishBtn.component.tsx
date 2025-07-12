'use client';

import type { ContestFinishBtnProps } from './contestFinishBtn.types';
import { ROUTER_PATHS } from '@/shared/constants';
import { Button } from 'antd';
import { InversedSecondaryButtonConfigProvider } from '@/shared/providers';
import { useRouter } from 'next/navigation';
import { useNotification } from '@/shared/hooks';

export const ContestFinishBtn = ({ ...props }: ContestFinishBtnProps) => {
  const router = useRouter();

  const notificationApi = useNotification();

  const handleClick = () => {
    router.push(ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS);
    notificationApi.info({
      message: 'Соревнование всё еще доступно',
      description:
        'Результаты будут опубликованы после его завершения и проверки всех решений',
      style: { width: 470 },
      showProgress: true,
      pauseOnHover: true,
    });
  };

  return (
    <InversedSecondaryButtonConfigProvider>
      <Button size="large" onClick={handleClick} {...props}>
        Завершить
      </Button>
    </InversedSecondaryButtonConfigProvider>
  );
};
