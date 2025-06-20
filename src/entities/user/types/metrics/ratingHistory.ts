import type { Rating } from '../rating';
import type { ISODate } from '@/shared/types';

export type RatingHistory = {
  date: ISODate; // Дата и время рейтинга в ISO формате
  value: Rating; // Значение рейтинга на этот момент
};
