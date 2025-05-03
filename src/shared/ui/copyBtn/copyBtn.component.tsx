import { CopyOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { CopyButtonProps } from './copyBtn.types';

export const CopyBtn = ({ handler }: CopyButtonProps) => {
  return (
    <Button type="text" icon={<CopyOutlined />} onClick={handler}></Button>
  );
};
