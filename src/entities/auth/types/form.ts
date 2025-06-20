import type { z } from 'zod';
import type {
  confirmEmailSchema,
  loginSchema,
  registerSchema,
} from '../validation';

export type LoginForm = z.infer<typeof loginSchema>;

export type RegisterForm = z.infer<typeof registerSchema>;

export type ConfirmEmailForm = z.infer<typeof confirmEmailSchema>;
