import { ConfigProvider } from "antd";
import type { DefaultProps } from "../../types";

export const LinkConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorLink: "#000",
          colorLinkHover: "#000",
          colorLinkActive: "#000",
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};
