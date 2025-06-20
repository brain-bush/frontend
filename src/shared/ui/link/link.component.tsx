import { default as UiKitLink } from "antd/es/typography/Link";
import { LinkConfigProvider } from "./link.providers";
import type { LinkProps } from "./link.types";

export const Link = ({ children, ...props }: LinkProps) => {
  return (
    <LinkConfigProvider>
      <UiKitLink {...props}>{children}</UiKitLink>
    </LinkConfigProvider>
  );
};
