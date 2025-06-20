import type { Url } from "next/dist/shared/lib/router/router";
import type { LinkProps } from "next/link";

export type LogoLinkProps = Omit<LinkProps, "href"> & {
  href?: Url;
  className?: string;
};
