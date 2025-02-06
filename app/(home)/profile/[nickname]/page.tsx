'use client';

import { useGetUserProfileQuery } from '@/features/profile/api';
import type { ProfileParamsWrapper } from '@/features/profile';
import { use } from 'react';

export default function ProfilePage({ params }: ProfileParamsWrapper) {
  const { nickname } = use(params);

  const { data, isSuccess } = useGetUserProfileQuery(nickname);

  return <>{isSuccess && data && <pre>{JSON.stringify(data, null, 2)}</pre>}</>;
}
