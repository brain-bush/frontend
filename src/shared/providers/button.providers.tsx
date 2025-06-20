import type { DefaultProps } from "../types";
import { ConfigProvider } from "antd";

export const SecondaryButtonConfigProvider = ({ children }: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {},
        components: {
          Button: {
            defaultBg: "#757575",
            defaultHoverBg: "#757575",
            defaultActiveBg: "#757575",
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

export const InversedSecondaryButtonConfigProvider = ({
  children,
}: DefaultProps) => {
  return (
    <ConfigProvider
      theme={{
        token: {},
        components: {
          Button: {
            defaultBg: "#d8d8d8",
            defaultHoverBg: "#d8d8d8",
            defaultActiveBg: "#d8d8d8",
            defaultColor: "rgba(0, 0, 0, 0.88)",
            defaultHoverColor: "rgba(0, 0, 0, 0.88)",
            defaultActiveColor: "rgba(0, 0, 0, 0.88)",
            defaultHoverBorderColor: "none",
            defaultActiveBorderColor: "none",
            colorTextDisabled: "rgba(0, 0, 0, 0.5)",
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};
