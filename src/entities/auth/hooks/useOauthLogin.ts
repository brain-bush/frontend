"use client";

import { useEffect } from "react";
import { actions } from "../model";
import { useAppDispatch } from "@/shared/model";
import type { OauthToken } from "../types";

/**
 * Custom hook to handle OAuth login using a token.
 * Dispatches a login action with the provided token when the token is available.
 *
 * @param oauthToken - The OAuth token to be used for login. If @param oauthToken.token null, no action is taken.
 */

export const useOauthLogin = (oauthToken: OauthToken): void => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (oauthToken.token) {
      dispatch(actions.oauthLogin({ oauthToken }));
    }
  }, [oauthToken, dispatch]);
};
