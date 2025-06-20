import type { SuccessStickerProps } from './successSticker.types';
import { Alert } from 'antd';
import { SuccessStickerConfigProvider } from './successSticker.providers';
import { CheckCircleOutlined } from '@ant-design/icons';

export const SuccessSticker = ({ ...props }: SuccessStickerProps) => {
  return (
    <SuccessStickerConfigProvider>
      <Alert
        message="Success"
        type="success"
        icon={<CheckCircleOutlined />}
        showIcon
        {...props}
      />
    </SuccessStickerConfigProvider>
  );
};
