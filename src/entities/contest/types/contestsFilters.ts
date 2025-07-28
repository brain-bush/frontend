import type { ISODate } from '@/shared/types';

export type ContestsFilters = {
  search: string;
  date: {
    start: ISODate | null;
    end: ISODate | null;
  };
};
