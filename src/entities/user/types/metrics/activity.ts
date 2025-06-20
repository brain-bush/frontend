import type { ISODate, Range } from "@/shared/types";

export type ActivityLevel = Range<0, 5>; // Уровень активности

export type ActivityEntry = {
  date: ISODate; // Дата активности
  count: number; // Количество активностей в этот день
  level: ActivityLevel;
};

export type Activity = {
  totalSent: number; // Количество отправленных решений за последний год
  totalActiveDays: number; // Количество активных дней
  maxSeries: number; // Максимальная серия активности
  activities: ActivityEntry[]; // Массив записей об активности
};
