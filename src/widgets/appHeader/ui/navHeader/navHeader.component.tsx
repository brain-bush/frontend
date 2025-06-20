"use client";

import { ROUTER_PATHS } from "@/shared/constants";
import Link from "next/link";
import styles from "./navHeader.module.scss";
import { useNotifyMessage } from "@/shared/hooks";

export const NavHeader = () => {
  const { contextHolder } = useNotifyMessage();

  return (
    <>
      {contextHolder}
      <div className={styles.linkBody}>
        <Link
          className={styles.navLinks}
          href={ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS}
        >
          Соревнования
        </Link>

        <Link
          className={styles.navLinks}
          onClick={(e) => {
            e.preventDefault();
            console.log("open notify");
          }}
          href="#"
        >
          Затычка
        </Link>
      </div>
    </>
  );
};
