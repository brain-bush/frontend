import type { DefaultProps } from '@/shared/types';
import type { Socials } from '../../types';

export type UserSocialsListProps = DefaultProps & {
  socials: Socials;
  nickname: string;
};
