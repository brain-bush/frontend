import type { LoginIdentifierType } from "../../types";
import { EMAIL_SETTINGS } from "../constants";

export const getIdentifierType = (identifier: string): LoginIdentifierType => {
  const isEmail = EMAIL_SETTINGS.REGEX.test(identifier);
  if (isEmail) {
    return "email";
  }

  return "nickname";
};
