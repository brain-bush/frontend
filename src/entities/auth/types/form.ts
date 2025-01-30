import type { z } from 'zod';
import type { loginSchema } from '../validation';

export type LoginForm = z.infer<typeof loginSchema>;
