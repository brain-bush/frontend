import type { RatingHistory } from "../../types";
import { RATING_LABEL } from "./ratingHistoryChart.constants";
import type { RatingHistoryChartConfigData } from "./ratingHistoryChart.types";

const getChartDate = (date: Date): string => {
  const year = date.getFullYear();
  const currentYear = new Date().getFullYear();

  const formatterOptions: Intl.DateTimeFormatOptions = {
    month: "short",
  };

  if (currentYear !== year) {
    formatterOptions.year = "numeric";
  }

  const formatted = date.toLocaleDateString("ru-RU", formatterOptions);

  return formatted.replace(" г.", "").replace(".", "");
};

export const getMappedConfigData = (
  data: RatingHistory[],
): RatingHistoryChartConfigData[] =>
  data.map((element) => ({
    date: getChartDate(new Date(element.date)),
    [RATING_LABEL]: element.value,
  }));
