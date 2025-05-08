'use client';

import type { DefaultProps } from '@/shared/types';
import { useEmailToConfirm } from '@/entities/auth';
import { useRouter } from 'next/navigation';
import { ROUTER_PATHS } from '@/shared/constants';
import { useEffect } from 'react';

export const ConfirmEmailProvider = ({ children }: DefaultProps) => {
  const { push } = useRouter();
  const emailToConfirm = useEmailToConfirm();

  useEffect(() => {
    if (!emailToConfirm) {
      push(ROUTER_PATHS.HOME + ROUTER_PATHS.REGISTER);
    }
  }, [emailToConfirm, push]);

  if (!emailToConfirm) {
    return null;
  }

  return children;
};
