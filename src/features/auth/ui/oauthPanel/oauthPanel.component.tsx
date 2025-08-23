import type { OauthPanelProps } from './oauthPanel.types';
import { CONTEXT_WORD } from './oauthPanel.constants';
import { Flex } from 'antd';
import { OauthLinks } from '../oauthLinks';
import Text from 'antd/es/typography/Text';
import styles from './oauthPanel.module.scss';

export const OauthPanel = ({ context }: OauthPanelProps) => {
  return (
    <Flex vertical gap="middle" align="center" justify="center">
      <Text type="secondary" className={styles.text}>
        или Вы можете&nbsp;{CONTEXT_WORD[context]}&nbsp;с помощью
      </Text>
      <OauthLinks />
    </Flex>
  );
};
