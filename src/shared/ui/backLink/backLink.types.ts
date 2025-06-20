import type { LinkProps } from "next/link";

export type BackLinkProps = LinkProps & {
  label: string;
  href: string;
};
