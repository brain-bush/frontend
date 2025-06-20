import type { FlexProps } from "antd";

export type FlexPropsOmitChildren = Omit<FlexProps, "children"> & {
  children?: React.ReactNode;
};
