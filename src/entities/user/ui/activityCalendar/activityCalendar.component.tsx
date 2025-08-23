import { formatIsoDate } from '@/shared/lib';
import type { ActivityCalendarProps } from './activityCalendar.types';
import { ActivityCalendar as UIActivityCalendar } from 'react-activity-calendar';
import {
  LABELS,
  MAX_LEVEL,
  THEME,
  WEEK_START,
} from './activityCalendar.constants';
import { ActivityTooltip } from './activityTooltip.component';

export const ActivityCalendar = ({ activities }: ActivityCalendarProps) => {
  const formattedActivities = activities.map(({ date, ...activity }) => ({
    ...activity,
    date: formatIsoDate(date),
  }));

  return (
    <UIActivityCalendar
      data={formattedActivities}
      hideTotalCount
      showWeekdayLabels
      maxLevel={MAX_LEVEL}
      weekStart={WEEK_START}
      labels={LABELS}
      theme={THEME}
      renderBlock={(block, activity) => (
        <ActivityTooltip block={block} activity={activity} />
      )}
    />
  );
};
