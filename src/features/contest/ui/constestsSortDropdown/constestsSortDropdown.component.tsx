'use client';

import { Dropdown, Space } from 'antd';
import type { ConstestsSortDropdownProps } from './constestsSortDropdown.types';
import { DownOutlined } from '@ant-design/icons';
import { useState } from 'react';
import Text from 'antd/es/typography/Text';

// пока без функционала, просто UI-затычка
export const ConstestsSortDropdown = ({
  ...props
}: ConstestsSortDropdownProps) => {
  const [sortType, setSortType] = useState<string | null>(null);

  return (
    <Dropdown
      trigger={['click']}
      menu={{
        activeKey: '1',
        items: [
          {
            key: '1',
            label: <Text>По дате</Text>,
            onClick: () => setSortType('По дате'),
          },
        ],
      }}
      {...props}>
      <a onClick={(e) => e.preventDefault()}>
        <Space>
          {sortType || 'Сортировать по'}
          <DownOutlined />
        </Space>
      </a>
    </Dropdown>
  );
};
