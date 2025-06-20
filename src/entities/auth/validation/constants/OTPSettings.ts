import type { StringSettings } from "../types";
import { OTP_LENGTH } from "../../constants";

export const OTP_SETTINGS: StringSettings = {
  MIN: OTP_LENGTH,
  MAX: OTP_LENGTH,
  REGEX: new RegExp(`^[0-9]{${OTP_LENGTH}}$`),
};
