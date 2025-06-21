'use client';

import { ROUTER_PATHS } from '@/shared/constants';
import Link from 'next/link';
import styles from './navHeader.module.scss';

export const NavHeader = () => {
  return (
    <>
      <div className={styles.linkBody}>
        <Link
          className={styles.navLinks}
          href={ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS}>
          Соревнования
        </Link>

        <Link
          className={styles.navLinks}
          onClick={(e) => {
            e.preventDefault();
            console.log('open courses');
          }}
          href="#">
          Курсы
        </Link>
      </div>
    </>
  );
};
