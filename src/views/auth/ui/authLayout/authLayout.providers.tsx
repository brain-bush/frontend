import type { DefaultProps } from "@/shared/types";
import { ConfigProvider } from "antd";

export const AuthLayoutConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: 24,
          fontSizeHeading2: 40,
        },
        components: {
          Layout: {
            headerBg: "#fff",
            bodyBg: "#fff",
            footerBg: "#ececec",
            footerPadding: 24,
          },
          Input: {
            colorIcon: "rgba(0, 0, 0, 0.25)",
            colorIconHover: "rgba(0, 0, 0, 0.35)",
            paddingBlock: 20,
            paddingInline: 24,
          },
          Button: {
            defaultBg: "#989898",
            defaultHoverBg: "#989898",
            defaultActiveBg: "#989898",
            defaultHoverColor: "inherit",
            defaultActiveColor: "inherit",
            defaultHoverBorderColor: "none",
            defaultActiveBorderColor: "none",
            colorTextDisabled: "#000",
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};
