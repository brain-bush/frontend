import type { AuthHeaderProps } from "./authHeader.types";
import { Header } from "antd/es/layout/layout";
import Title from "antd/es/typography/Title";
import styles from "./authHeader.module.scss";

export const AuthHeader = ({ title }: AuthHeaderProps) => {
  return (
    <Header className={styles.container}>
      <Title level={2} className={styles.title}>
        {title}
      </Title>
    </Header>
  );
};
