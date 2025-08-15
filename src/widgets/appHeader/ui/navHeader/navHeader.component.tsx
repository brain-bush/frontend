import { ROUTER_PATHS } from '@/shared/constants';
import Link from 'next/link';
import styles from './navHeader.module.scss';
import Text from 'antd/es/typography/Text';

export const NavHeader = () => {
  return (
    <nav>
      <Link
        className={styles.navLink}
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS}>
        <Text className={styles.text}>Соревнования</Text>
      </Link>

      <Link className={styles.navLink} href="#">
        <Text className={styles.text}>Курсы</Text>
      </Link>
    </nav>
  );
};
