import { getWordWithNumber } from '@/shared/lib';
import { Tooltip } from 'antd';
import type { Activity, BlockElement } from 'react-activity-calendar';

type ActivityTooltipProps = {
  block: BlockElement;
  activity: Activity;
};

const NO_ACTIVITY_TEXT = 'Нет активностей';

export const ActivityTooltip = ({ block, activity }: ActivityTooltipProps) => {
  const { count, date } = activity;

  const formattedDate = new Date(date).toLocaleDateString('ru-RU', {
    month: 'short',
    day: 'numeric',
  });

  const activityWord =
    count > 0
      ? getWordWithNumber(count, {
          singular: 'активность',
          few: 'активности',
          plural: 'активностей',
        })
      : NO_ACTIVITY_TEXT;

  return (
    <Tooltip title={`${activityWord} на ${formattedDate}`}>{block}</Tooltip>
  );
};
