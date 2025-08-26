'use client';

import type { NotificationArgsProps } from 'antd';
import type { NotificationType } from '../types';
import { useContext, useMemo } from 'react';
import { NotificationContext } from '../contexts';
import { DEFAULT_NOTIFICATION_ARGS } from '../constants';

export const useNotification = () => {
  const api = useContext(NotificationContext);

  const wrapMethod =
    (method: NotificationType) => (args: NotificationArgsProps) =>
      api[method]({ ...DEFAULT_NOTIFICATION_ARGS[method], ...args });

  return useMemo(
    () => ({
      info: wrapMethod('info'),
      success: wrapMethod('success'),
      error: wrapMethod('error'),
      warning: wrapMethod('warning'),
    }),
    [api]
  );
};
