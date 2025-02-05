import type { ISODate } from '@/shared/types';

export type Rating = number; // Рейтинг пользователя

export type RatingHistory = {
  date: ISODate; // Дата и время рейтинга в ISO формате
  value: Rating; // Значение рейтинга на этот момент
};
