"use client";

import type { AuthState } from "../types";
import { useAuthState } from "./useAuthState";

type AuthEmailToConfirmState = AuthState["emailToConfirm"];

/**
 * Hook to retrieve the email address that is currently pending confirmation.
 *
 * This email is set during the registration process (register/confirm-email step).
 * Once the email is confirmed, this value becomes null. It will also be null
 * if the user has not initiated the registration process.
 *
 * @returns The email awaiting confirmation, or null if there is none.
 */
export const useEmailToConfirm = (): AuthEmailToConfirmState => {
  const { emailToConfirm } = useAuthState();

  return emailToConfirm;
};
