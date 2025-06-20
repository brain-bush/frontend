import type { AuthLayoutProps } from "./authLayout.types";
import { Flex, Layout } from "antd";
import { AuthLayoutConfigProvider } from "./authLayout.providers";
import styles from "./authLayout.module.scss";

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <AuthLayoutConfigProvider>
      <Flex
        vertical
        align="center"
        justify="center"
        className={styles.pageWrapper}
      >
        <div className={styles.container}>
          <Layout className={styles.layout}>{children}</Layout>
        </div>
      </Flex>
    </AuthLayoutConfigProvider>
  );
};
