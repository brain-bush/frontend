import type { NotificationInstance } from 'antd/es/notification/interface';
import { notification } from 'antd';
import { createContext } from 'react';

export const NotificationContext =
  createContext<NotificationInstance>(notification);
