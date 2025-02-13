import { YA_OAUTH_URL } from '@/entities/auth';
import { VkSvg, YandexSvg } from '@/shared/ui/';
import { Flex } from 'antd';
import Link from 'next/link';
import styles from './oauthLinks.module.scss';

export const OauthLinks = () => {
  return (
    <Flex component="ul" gap="middle" align="center" justify="center">
      <Flex component="li" className={styles.item}>
        <Link href={YA_OAUTH_URL}>
          <VkSvg />
        </Link>
      </Flex>
      <Flex component="li" className={styles.item}>
        <Link href={YA_OAUTH_URL}>
          <YandexSvg />
        </Link>
      </Flex>
    </Flex>
  );
};
