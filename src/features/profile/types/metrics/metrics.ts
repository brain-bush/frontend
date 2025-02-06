import type { Activity } from './activity';
import type { Problems } from './problems';
import type { RatingHistory } from './ratingHistory';

export type UserMetrics = {
  ratingHistories: RatingHistory[]; // История изменения рейтинга
  activity: Activity; // Данные о активности пользователя
  problems: Problems; // Статистика по проблемам
};
