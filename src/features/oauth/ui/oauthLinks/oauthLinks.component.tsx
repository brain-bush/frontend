import { YA_OAUTH_URL } from '@/entities/auth';
import { Icon } from '@/shared/ui';
import { Flex } from 'antd';
import Link from 'next/link';
import styles from './oauthLinks.module.scss';

export const OauthLinks = () => {
  return (
    <Flex component="ul" gap="middle" align="center" justify="center">
      <Flex component="li" className={styles.item}>
        <Link href={YA_OAUTH_URL}>
          <Icon name="vk" alt="Войти при помощи Вконтакте" />
        </Link>
      </Flex>
      <Flex component="li" className={styles.item}>
        <Link href={YA_OAUTH_URL}>
          <Icon name="yandex" alt="Войти при помощи Яндекс" />
        </Link>
      </Flex>
    </Flex>
  );
};
