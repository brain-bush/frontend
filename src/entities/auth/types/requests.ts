import type { LoginForm, RegisterForm } from './form';
import type { LoginIdentifierType } from './loginIdentifierType';
import type { OauthToken } from './oauthToken';

export type OauthLoginRequest = {
  oauthToken: OauthToken;
};

export type LocalLoginRequest = LoginForm & {
  identifierType: LoginIdentifierType;
};

export type RegisterRequest = RegisterForm;

export type ConfirmEmailRequest = {
  email: string;
  code: string;
};

export type RequestNewCodeRequest = {
  email: string;
};
