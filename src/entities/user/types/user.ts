import type { Rating } from './rating';

export type Socials = {
  github?: string;
  email?: string;
};

export type User = {
  nickname: string;
  firstName: string;
  lastName: string;
  avatar: string;
  rating: Rating;
  socials: Socials;
};
