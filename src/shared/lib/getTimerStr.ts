import { getDurationParts, getSecondsByDate } from "../lib";

type Options = {
  alwaysShowHours?: boolean;
  start?: Date;
};

/**
 * Builds a countdown timer string showing hours, minutes, and seconds remaining
 * between a (possibly shifted) start time and an end time, formatted with
 * zero-padding and an optional hours field.
 *
 * @param now - The current Date against which the countdown is measured.
 * @param end - The Date at which the timer expires.
 * @param options - Configuration options:
 *   @param options.start - The Date from which the timer offset is calculated.
 *                          Defaults to the Unix epoch (new Date(0)).
 *   @param options.alwaysShowHours - If `true`, always include the hours field
 *                                   (even when zero). If `false`, omit hours
 *                                   when zero. Defaults to `true`.
 *
 * @returns A string in one of these formats, all segments zero-padded to two digits:
 *   - `"HH : MM : SS"`  (when `alwaysShowHours === true` **or** remaining hours > 0)
 *   - `"MM : SS"`       (when `alwaysShowHours === false` **and** remaining hours = 0)
 *
 * @example
 * // Standard 5-minute countdown from now
 * const now = new Date();
 * const fiveMinsLater = new Date(now.getTime() + 5 * 60 * 1000);
 * getTimerStr(now, fiveMinsLater);
 * // -> "00 : 05 : 00"
 *
 * @example
 * // Countdown with custom start offset (e.g. you started at 00:01:00)
 * const now = new Date("1970-01-01T00:02:30Z");
 * const end = new Date("1970-01-01T00:05:00Z");
 * getTimerStr(now, end, { start: new Date("1970-01-01T00:01:00Z"), alwaysShowHours: false });
 * // timerDuration = 240s (4 minutes)
 * // nowSeconds - startSeconds = 90s elapsed → 150s remaining
 * // -> "02 : 30"
 */
export const getTimerStr = (
  now: Date,
  end: Date,
  { start = new Date(0), alwaysShowHours = true }: Options = {},
): string => {
  const startSeconds = getSecondsByDate(start);
  const endSeconds = getSecondsByDate(end);
  const nowSeconds = getSecondsByDate(now);

  const timerDuration = endSeconds - startSeconds;

  const secondsLeft =
    startSeconds > nowSeconds
      ? timerDuration
      : Math.max(endSeconds - nowSeconds, 0);

  const { hours, minutes, seconds } = getDurationParts(secondsLeft);

  const formattedHours = hours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");
  const formattedSeconds = seconds.toString().padStart(2, "0");

  const isHoursShown = alwaysShowHours || hours !== 0;

  const hoursPreffix = isHoursShown ? `${formattedHours} : ` : "";

  return hoursPreffix + `${formattedMinutes} : ${formattedSeconds}`;
};
