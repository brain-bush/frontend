'use client';

import type { ContestParams } from '../types';
import { useParams } from 'next/navigation';

export const useContestParams = () => useParams<ContestParams>();
