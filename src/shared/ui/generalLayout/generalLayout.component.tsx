import type { GeneralLayoutProps } from "./generalLayout.types";
import { Layout } from "antd";
import { cn } from "../../lib";
import { Content } from "antd/es/layout/layout";
import Sider from "antd/es/layout/Sider";
import styles from "./generalLayout.module.scss";

export const GeneralLayout = ({
  sider = {},
  width = "xl",
  children,
  className,
}: GeneralLayoutProps) => {
  const hasSider = Boolean(sider.toRender);

  return (
    <Layout
      hasSider={hasSider}
      className={cn(
        styles.container,
        sider.type && styles[sider.type],
        styles[width],
        className,
      )}
    >
      {hasSider && (
        <Sider
          theme={"light"}
          className={styles.sider}
          collapsed
          collapsedWidth={296}
        >
          {sider.toRender}
        </Sider>
      )}
      <Content>{children}</Content>
    </Layout>
  );
};
