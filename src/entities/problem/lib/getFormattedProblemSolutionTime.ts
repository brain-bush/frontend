import { getSecondsByDate, getDurationParts } from "@/shared/lib";

export const getFormattedProblemSolutionTime = (
  first: Date,
  second: Date,
): string => {
  const firstSeconds = getSecondsByDate(first);
  const secondSeconds = getSecondsByDate(second);

  const differrence = Math.abs(firstSeconds - secondSeconds);
  const { hours, minutes } = getDurationParts(differrence);

  const formattedHours = hours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");

  return `${formattedHours}:${formattedMinutes}`;
};
