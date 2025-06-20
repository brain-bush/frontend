import { Flex } from "antd";
import { LogoLink, HeaderButtons, NavHeader } from "./ui";
import { Header } from "antd/es/layout/layout";
import styles from "./appHeader.module.scss";

export const AppHeader = () => {
  return (
    <Header className={styles.header}>
      <Flex
        gap="large"
        justify="space-between"
        align="center"
        className={styles.content}
      >
        <LogoLink />
        <NavHeader />
        <HeaderButtons />
      </Flex>
    </Header>
  );
};
