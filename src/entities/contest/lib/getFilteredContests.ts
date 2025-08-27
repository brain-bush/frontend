import type {
  ContestsFilters,
  ContestsTabKey,
  FilteredContests,
  ContestForList,
} from '../types';
import { isAfter, isBefore, startOfDay } from 'date-fns';

export const getFilteredContests = (
  contests: ContestForList[],
  filters: ContestsFilters
): FilteredContests => {
  const { date, search } = filters;

  const result = contests.reduce(
    (acc, contest) => {
      const {
        name: contestName,
        start: contestStart,
        contestId,
        status,
        isUserRegistered,
      } = contest;
      const formattedSearch = search.trim().toLowerCase();

      // search filter
      if (
        formattedSearch !== '' &&
        !contestName.trim().toLowerCase().includes(formattedSearch) &&
        !contestId.toString().includes(formattedSearch)
      )
        return acc;

      // date filter
      const contestStartDate = startOfDay(contestStart);
      if (date.start && isBefore(contestStartDate, startOfDay(date.start)))
        return acc;
      if (date.end && isAfter(contestStartDate, startOfDay(date.end)))
        return acc;

      // forming arrays of result
      if (isUserRegistered) {
        acc.history.push(contest);
      }
      if (status === 'upcoming' || status === 'ongoing') {
        acc.available.push(contest);
      } else {
        acc.ended.push(contest);
      }

      return acc;
    },
    {
      available: [],
      ended: [],
      history: [],
    } as FilteredContests
  );

  // sort result by date
  for (const key in result) {
    result[key as ContestsTabKey].sort((a, b) => {
      const isOldFirst = key === 'available';
      const dateA = new Date(a.start).getTime();
      const dateB = new Date(b.start).getTime();

      return isOldFirst ? dateA - dateB : dateB - dateA;
    });
  }

  return result;
};
