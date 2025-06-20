export type { StringSettings } from "./types";
export { loginSchema } from "./login";
export { registerSchema } from "./register";
export { confirmEmailSchema } from "./confirmEmail";
export {
  NICKNAME_SETTINGS,
  PASSWORD_SETTINGS,
  EMAIL_SETTINGS,
  IDENTIFIER_SETTINGS,
} from "./constants";
export { getSymbolsWordWithNumber, getIdentifierType } from "./lib";
