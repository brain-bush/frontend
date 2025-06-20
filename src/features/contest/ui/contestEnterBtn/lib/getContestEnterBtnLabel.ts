import type { ContestStatus } from "@/entities/contest";

export const getContestEnterBtnLabel = (
  status: ContestStatus,
  isUserRegistered: boolean,
) => {
  const labels = {
    archive: "Результаты",
    counting: "Результаты",
    ongoing: "Вход",
    upcoming: isUserRegistered ? "Вход" : "Регистрация",
  };

  return labels[status];
};
