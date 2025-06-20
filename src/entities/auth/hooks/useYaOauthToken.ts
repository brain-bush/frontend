"use client";

import type { OauthToken } from "../types";

/**
 * Returns the OAuth token from the URL hash if it's present.
 *
 * On success, returns the OAuth token as a string. On failure, returns null.
 *
 * Example:
 *   Given the URL `http://localhost:3000#access_token=token123`
 *   `useYaOauthToken()` will return `token123`.
 *
 * @returns { OauthToken } The OAuth token with "yandex" type.
 */
export const useYaOauthToken = (): OauthToken => {
  const hash = window.location.hash;
  if (hash) {
    const queryParams = new URLSearchParams(hash.slice(1));
    const token = queryParams.get("access_token");
    return { type: "yandex", token };
  } else {
    return { type: "yandex", token: null };
  }
};
