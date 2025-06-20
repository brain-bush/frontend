import type { StringSettings } from "../types";

const MIN = 3;
const MAX = 16;

export const NICKNAME_SETTINGS: StringSettings = {
  MIN,
  MAX,
  REGEX: new RegExp(`^[a-zA-Z0-9_]{${MIN},${MAX}}$`),
};
