import { Typography } from 'antd';
import { LinkConfigProvider } from './link.providers';
import type { LinkProps } from './link.types';

export const Link = ({ children, ...props }: LinkProps) => {
  return (
    <LinkConfigProvider>
      <Typography.Link {...props}>{children}</Typography.Link>
    </LinkConfigProvider>
  );
};
