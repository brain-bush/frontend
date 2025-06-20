"use client";

import type { AuthState } from "../types";
import { useAuthState } from "./useAuthState";

type AuthUserState = AuthState["user"];

/**
 * Hook to retrieve the current user state.
 *
 * @returns The current user, or null if the user is not authenticated.
 */
export const useUser = (): AuthUserState => {
  const { user } = useAuthState();

  return user;
};
