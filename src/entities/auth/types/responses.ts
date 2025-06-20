import type { AuthUser } from "./authUser";

export type AuthResponse = AuthUser;

export type OauthLoginResponse = AuthResponse;

export type LocalLoginResponse = AuthResponse;

export type RefreshResponse = AuthResponse;

export type ConfirmEmailResponse = AuthResponse;

export type RegisterResponse = {
  email: string;
};
