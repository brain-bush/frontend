import type { LoginForm } from './form';
import type { LoginIdentifierType } from './loginIdentifierType';
import type { OauthToken } from './oauthToken';

export type OauthLoginRequest = {
  oauthToken: OauthToken;
};

export type LocalLoginRequest = LoginForm & {
  identifierType: LoginIdentifierType;
};

export type RegisterRequest = {
  email: string;
  password: string;
  confirmPassword: string;
  nickname: string;
  firstName: string;
  lastName: string;
}; // переделать под наследование от схемы zod при появлении типизации формы регистрации

export type ConfirmEmailRequest = {
  email: string;
  code: string;
};

export type RequestNewCodeRequest = {
  email: string;
};
