import type { EditProfileBtnProps } from "./editProfileBtn.types";
import { ROUTER_PATHS } from "@/shared/constants";
import { SecondaryButtonConfigProvider } from "@/shared/providers";
import { Button } from "antd";
import Link from "next/link";

export const EditProfileBtn = ({
  className,
  ...props
}: EditProfileBtnProps) => {
  return (
    <SecondaryButtonConfigProvider>
      <Link
        href={ROUTER_PATHS.HOME + ROUTER_PATHS.SETTINGS}
        legacyBehavior
        passHref
      >
        <Button block size="large" className={className} {...props}>
          Редактировать профиль
        </Button>
      </Link>
    </SecondaryButtonConfigProvider>
  );
};
