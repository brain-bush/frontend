import type { LanguageDropdownProps } from './languageDropdown.types';
import type { MenuProps } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import { Button, Dropdown, Space } from 'antd';
import { LANGUAGES } from '../../constants';
import { Loader } from '@/shared/ui';
import { cloneElement } from 'react';

export const LanguageDropdown = ({
  languages,
  selectedLanguage = 70,
  onClick,
  isLoading,
}: LanguageDropdownProps) => {
  const items: MenuProps['items'] = languages?.map((languageId) => ({
    label: LANGUAGES[languageId].label,
    key: languageId,
  }));

  const menuProps = {
    items,
    onClick,
  };

  return (
    <Dropdown
      menu={menuProps}
      disabled={isLoading}
      trigger={['click']}
      dropdownRender={(menu) => (
        <>
          {cloneElement(
            menu as React.ReactElement<{
              style: React.CSSProperties;
            }>,
            { style: { maxHeight: '60dvh' } }
          )}
        </>
      )}>
      <Button>
        <Space>
          <DownOutlined />
          {isLoading ? (
            <Loader size="small" />
          ) : (
            LANGUAGES[selectedLanguage].label
          )}
        </Space>
      </Button>
    </Dropdown>
  );
};
