import { format, parseISO } from "date-fns";

/**
 * Format an ISO date string into a human-readable format.
 * @param iso The ISO date string (e.g. '2022-07-01T14:30:00.000Z')
 * @param formatStr The format string (default: 'yyyy-MM-dd')
 * @returns The formatted date string (e.g. '2022-07-01')
 */
export const formatIsoDate = (
  iso: string,
  formatStr = "yyyy-MM-dd",
): string => {
  const date = parseISO(iso);
  return format(date, formatStr);
};
