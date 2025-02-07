export const getTimezone = (): string =>
  Intl.DateTimeFormat().resolvedOptions().timeZone;
