'use client';

import { ROUTER_PATHS } from '@/shared/constants';
import { useAuthState } from '@/entities/auth';
import { useNotification } from '@/shared/hooks';
import Link from 'next/link';
import styles from './navHeader.module.scss';
import Text from 'antd/es/typography/Text';

export const NavHeader = () => {
  const notificationApi = useNotification();

  const { user, isAuth } = useAuthState();

  const isUserDefined = isAuth && user;

  const interactiveGamesHref = isUserDefined
    ? ROUTER_PATHS.HOME +
      ROUTER_PATHS.INTERACTIVE_GAMES(user.id.toString(), user.nickname)
    : '#';

  return (
    <nav>
      <Link
        className={styles.navLink}
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.ABOUT_US}>
        <Text className={styles.text}>О нас</Text>
      </Link>

      <Link
        className={styles.navLink}
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS}>
        <Text className={styles.text}>Соревнования</Text>
      </Link>

      <Link className={styles.navLink} href="#">
        <Text className={styles.text}>Курсы</Text>
      </Link>

      <Link
        className={styles.navLink}
        href={interactiveGamesHref}
        onClick={(event) => {
          if (!isUserDefined) {
            event.preventDefault();
            notificationApi.error({
              message: 'Ошибка',
              description: 'Необходимо авторизироваться',
            });
          }
        }}>
        <Text className={styles.text}>Интерактивные задачи</Text>
      </Link>
    </nav>
  );
};
