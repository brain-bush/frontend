export { authApi } from './api';

export {
  AUTH_REDUCER_PATH,
  actions,
  authReducer,
  selectors,
  confirmEmail,
  localLogin,
  logout,
  oauthLogin,
} from './model';

export {
  useOauthLogin,
  useYaOauthToken,
  useAuthState,
  useUser,
  useEmailToConfirm,
} from './hooks';

export { YA_OAUTH_URL, OTP_LENGTH } from './constants';

export {
  confirmEmailSchema,
  registerSchema,
  loginSchema,
  IDENTIFIER_SETTINGS,
  NICKNAME_SETTINGS,
  PASSWORD_SETTINGS,
  getIdentifierType,
  getSymbolsWordWithNumber,
} from './validation';
export type {
  AuthUser,
  LoginForm,
  RegisterForm,
  ConfirmEmailForm,
  ConfirmEmailRequest,
  OauthLoginResponse,
  LocalLoginResponse,
  ConfirmEmailResponse,
  RegisterResponse,
  RefreshResponse,
  OauthToken,
  LoginIdentifierType,
} from './types';

export { getMockAuthUser } from './mock';
