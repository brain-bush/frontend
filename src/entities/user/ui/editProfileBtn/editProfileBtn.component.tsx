import type { EditProfileBtnProps } from './editProfileBtn.types';
import { ROUTER_PATHS } from '@/shared/constants';
import { Button } from 'antd';
import Link from 'next/link';

export const EditProfileBtn = ({
  className,
  ...props
}: EditProfileBtnProps) => {
  return (
    <Link
      href={ROUTER_PATHS.HOME + ROUTER_PATHS.SETTINGS}
      legacyBehavior
      passHref>
      <Button
        block
        size="large"
        type="primary"
        className={className}
        {...props}>
        Редактировать профиль
      </Button>
    </Link>
  );
};
