import type { NoticeTagProps } from './noticeTag.types';
import { Tag } from 'antd';
import { NOTICE_TAG_SETTINGS } from './noticeTag.constants';

export const NoticeTag = ({ type, ...props }: NoticeTagProps) => {
  const { color, children, icon } = NOTICE_TAG_SETTINGS[type];

  return (
    <Tag icon={icon} color={color} {...props}>
      {children}
    </Tag>
  );
};
