import type { Rating } from './metrics';

type Socials = {
  github?: string;
};

export type User = {
  nickname: string;
  firstName: string;
  lastName: string;
  avatar: string;
  rating: Rating;
  socials?: Socials;
};
