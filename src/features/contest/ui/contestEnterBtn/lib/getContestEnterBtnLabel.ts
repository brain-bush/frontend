import type { ContestStatus } from '@/entities/contest';

export const getContestEnterBtnLabel = (
  status: ContestStatus,
  isUserRegistered: boolean
) => {
  const enterOrRegisterLabel = isUserRegistered ? 'Вход' : 'Регистрация';

  const labels = {
    archive: 'Результаты',
    counting: 'Результаты',
    ongoing: enterOrRegisterLabel,
    upcoming: enterOrRegisterLabel,
  };

  return labels[status];
};
