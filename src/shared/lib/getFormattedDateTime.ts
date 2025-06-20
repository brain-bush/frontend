export const getFormattedDateTime = (targetDate: Date) => {
  const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const timePart = timeFormatter.format(targetDate);

  const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const datePart = dateFormatter.format(targetDate);

  return `${timePart} ${datePart}`;
};
