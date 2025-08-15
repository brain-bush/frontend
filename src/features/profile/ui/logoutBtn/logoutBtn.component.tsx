'use client';

import type { LogoutBtnProps } from './logoutBtn.types';
import { ROUTER_PATHS } from '@/shared/constants';
import { actions } from '@/entities/auth';
import { useAppDispatch } from '@/shared/model';
import { Button } from 'antd';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

export const LogoutBtn = ({ ...props }: LogoutBtnProps) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleLogout = useCallback(() => {
    dispatch(actions.logout());
    router.push(ROUTER_PATHS.HOME + ROUTER_PATHS.LOGIN);
  }, [dispatch, router]);

  return (
    <Button block size="large" type="default" onClick={handleLogout} {...props}>
      Выйти из аккаунта
    </Button>
  );
};
