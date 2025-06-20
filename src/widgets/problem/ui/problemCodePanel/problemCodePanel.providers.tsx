import type { DefaultProps } from "@/shared/types";
import { ConfigProvider } from "antd";

export const SendCodeBtnConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {},
        components: {
          Button: {
            defaultBg: "#555",
            defaultHoverBg: "#555",
            defaultActiveBg: "#555",
            defaultColor: "#fff",
            defaultHoverColor: "#fff",
            defaultActiveColor: "#fff",
            defaultHoverBorderColor: "none",
            defaultActiveBorderColor: "none",
            colorTextDisabled: "#a6a5a8",
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};
