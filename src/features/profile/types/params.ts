import type { User } from '@/entities/user';

export type ProfileParams = Pick<User, 'nickname'>;
