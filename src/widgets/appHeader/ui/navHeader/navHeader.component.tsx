import { ROUTER_PATHS } from '@/shared/constants';
import Link from 'next/link';
import styles from './navHeader.module.scss';

export const NavHeader = () => {
  return (
    <nav>
      <Link
        className={styles.navLink}
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS}>
        Соревнования
      </Link>

      <Link className={styles.navLink} href="#">
        Курсы
      </Link>
    </nav>
  );
};
