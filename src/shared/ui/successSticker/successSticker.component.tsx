import type { SuccessStickerProps } from './successSticker.types';
import { Alert } from 'antd';
import { SuccessStickerConfigProvider } from './successSticker.providers';
import { CheckCircleOutlined } from '@ant-design/icons';
import styles from './successSticker.module.scss';

export const SuccessSticker = ({ ...props }: SuccessStickerProps) => {
  return (
    <SuccessStickerConfigProvider>
      <Alert
        className={styles.sticker}
        message="Success"
        type="success"
        icon={<CheckCircleOutlined />}
        showIcon
        {...props}
      />
    </SuccessStickerConfigProvider>
  );
};
