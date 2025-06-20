import type { DefaultProps } from "../../types";
import { ConfigProvider } from "antd";

export const BackLinkConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider theme={{ token: { fontSize: 16 } }}>
      {children}
    </ConfigProvider>
  );
};
