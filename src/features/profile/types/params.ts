import type { User } from '@/entities/user';
import type { ParamsWrapper } from '@/shared/types';

export type ProfileParams = Pick<User, 'nickname'>;

export type ProfileParamsWrapper = ParamsWrapper<ProfileParams>;
