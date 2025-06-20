'use client';

import { useAppSelector } from '@/shared/model';
import { selectors } from '../model';
import type { AuthState } from '../types';

type ExtendedAuthState = AuthState & {
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  isIdle: boolean;
  isAuth: boolean;
};

/**
 * Custom hook to retrieve the authentication state.
 *
 * @returns {ExtendedAuthState} An object containing various states related to authentication:
 * - isLoading: Indicates if an authentication process is currently in progress.
 * - isSuccess: Indicates if the authentication process was successful.
 * - isError: Indicates if there was an error during the authentication process.
 * - isIdle: Indicates if the authentication process is idle.
 * - isInit: Indicates if the authentication state has been initialized.
 * - status: The current status of the authentication process.
 * - isAuth: Indicates if the user is currently authenticated.
 * - emailToConfirm: The user email on register/confirm-email step. Becomes null after confirming email.
 * - user: The authenticated user object or null if no user is authenticated.
 * - errors: An array of errors encountered during the authentication process.
 */

export const useAuthState = (): ExtendedAuthState => {
  const isLoading = useAppSelector(selectors.getIsLoading);
  const isSuccess = useAppSelector(selectors.getIsSuccess);
  const isError = useAppSelector(selectors.getIsError);
  const isIdle = useAppSelector(selectors.getIsIdle);
  const isInit = useAppSelector(selectors.getIsInit);
  const status = useAppSelector(selectors.getStatus);
  const isAuth = useAppSelector(selectors.getIsAuth);
  const user = useAppSelector(selectors.getUser);
  const emailToConfirm = useAppSelector(selectors.getEmailToConfirm);
  const errors = useAppSelector(selectors.getErrors);
  // console.log("USER INFO FROM REDUX: ", user)
  return {
    isLoading,
    isSuccess,
    isError,
    isInit,
    isIdle,
    status,
    isAuth,
    user,
    emailToConfirm,
    errors,
  };
};
