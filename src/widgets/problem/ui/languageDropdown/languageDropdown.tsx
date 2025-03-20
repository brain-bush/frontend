import { DownOutlined } from '@ant-design/icons';
import { Button, Dropdown, Space } from 'antd';
import { items } from './items';
import type { LanguageDropdownProps } from './languageDropdown.types';

export const LanguageDropdown = ({
  language,
  onClick,
}: LanguageDropdownProps) => {
  const menuProps = {
    items,
    onClick: onClick,
  };

  return (
    <Dropdown menu={menuProps} trigger={['click']}>
      <Button>
        <Space>
          <DownOutlined />
          {language}
        </Space>
      </Button>
    </Dropdown>
  );
};
