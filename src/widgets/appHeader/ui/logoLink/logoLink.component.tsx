import type { LogoLinkProps } from "./logoLink.types";
import { ROUTER_PATHS } from "@/shared/constants";
import { Logo } from "@/shared/ui";
import { cn } from "@/shared/lib";
import Link from "next/link";
import styles from "./logoLink.module.scss";

export const LogoLink = ({ className, ...props }: LogoLinkProps) => {
  return (
    <Link
      href={ROUTER_PATHS.HOME + ROUTER_PATHS.CONTESTS}
      className={cn(className, styles.link)}
      {...props}
    >
      <Logo />
    </Link>
  );
};
