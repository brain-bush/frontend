import type { ConfirmEmailForm, LoginForm, RegisterForm } from './form';
import type { LoginIdentifierType } from './loginIdentifierType';
import type { OauthToken } from './oauthToken';

export type OauthLoginRequest = {
  oauthToken: OauthToken;
};

export type LocalLoginRequest = LoginForm & {
  identifierType: LoginIdentifierType;
};

export type RegisterRequest = Omit<RegisterForm, 'policy'>;

export type ConfirmEmailRequest = ConfirmEmailForm & {
  email: string;
};

export type RequestNewCodeRequest = {
  email: string;
};
