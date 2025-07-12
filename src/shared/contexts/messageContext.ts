import type { MessageInstance } from 'antd/es/message/interface';
import { message } from 'antd';
import { createContext } from 'react';

export const MessageContext = createContext<MessageInstance>(message);
