import type { NotificationArgsProps } from 'antd';
import type { NotificationType } from '../types';

const GENERAL_ARGS: Pick<
  NotificationArgsProps,
  'pauseOnHover' | 'showProgress'
> = { pauseOnHover: true, showProgress: true };

export const DEFAULT_NOTIFICATION_ARGS: Record<
  NotificationType,
  NotificationArgsProps
> = {
  info: {
    ...GENERAL_ARGS,
    message: 'Информация',
  },
  success: {
    ...GENERAL_ARGS,
    message: 'Успех',
  },
  warning: {
    ...GENERAL_ARGS,
    message: 'Предупреждение',
  },
  error: {
    ...GENERAL_ARGS,
    message: 'Ошибка',
    description: 'Упс! Что то пошло не так',
  },
};
