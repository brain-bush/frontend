import type { AuthUser } from './authUser';

export type AuthResponse = AuthUser;

export type OauthLoginResponse = AuthResponse;

export type RefreshResponse = AuthResponse;
