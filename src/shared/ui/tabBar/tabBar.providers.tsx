import type { DefaultProps } from "../../types";
import { ConfigProvider } from "antd";

export const TabBarConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Tabs: {
            horizontalMargin: "0",
            cardBg: "#ededed",
            itemColor: "#555",
            itemSelectedColor: "#555",
            itemHoverColor: "#555",
            itemActiveColor: "#555",
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};
