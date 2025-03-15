import type { MenuProps } from 'antd';

export type LangDropdownProps = {
  language: string;
  clickHandler: MenuProps['onClick'];
};
