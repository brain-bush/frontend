'use client';

import { ROUTER_PATHS } from '@/shared/constants';
import Link from 'next/link';
import { useEffect } from 'react';
import styles from './navHeader.module.scss';

export const NavHeader = () => {
  useEffect(() => {
    console.log('ROUT PATH: ', ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS);
  });
  return (
    <div className={styles.linkBody}>
      <Link
        className={styles.navLinks}
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS}>
        Соревнования
      </Link>

      <Link className={styles.navLinks} href="#">
        Затычка
      </Link>
    </div>
  );
};
