'use client';

import { useParams } from 'next/navigation';
import type { ProfileParams } from '../types';

export const useProfileParams = () => useParams<ProfileParams>();
