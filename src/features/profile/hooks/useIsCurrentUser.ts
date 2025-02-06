'use client';

import { useUser } from '@/entities/auth';
import { useProfileParams } from './useProfileParams';

/**
 * Hook to determine if the current authenticated user is the same as the user in the profile parameters.
 *
 * @returns {boolean} True if the current user's nickname matches the nickname from the profile parameters, false otherwise.
 */
export const useIsCurrentUser = (): boolean => {
  const user = useUser();
  const { nickname } = useProfileParams();

  if (!user) return false;

  return user.nickname === nickname;
};
