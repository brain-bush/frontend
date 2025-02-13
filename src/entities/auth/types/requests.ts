import type { LoginIdentifierType } from './loginIdentifierType';
import type { OauthToken } from './oauthToken';

export type OauthLoginRequest = {
  oauthToken: OauthToken;
};

export type LocalLoginRequest = {
  identifier: string;
  identifierType: LoginIdentifierType;
  password: string;
  rememberMe: boolean;
}; // переделать под наследование схем zod при появлении типизации форм

export type RegisterRequest = {
  email: string;
  password: string;
  confirmPassword: string;
  nickname: string;
  firstName: string;
  lastName: string;
}; // переделать под наследование схем zod при появлении типизации форм

export type ConfirmEmailRequest = {
  email: string;
  code: string;
};

export type RequestNewCodeRequest = {
  email: string;
};
