import type { Activity } from './activity';
import type { ProblemsUserMetric } from './problems';
import type { RatingHistory } from './ratingHistory';

export type UserMetrics = {
  ratingHistory: RatingHistory[]; // История изменения рейтинга
  activity: Activity; // Данные о активности пользователя
  problems: ProblemsUserMetric; // Статистика по проблемам
};
