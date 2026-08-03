import { z } from 'zod';
import { REGEX_PATTERNS } from '../constants/regex.constants';

export const emailSchema = z
  .string()
  .min(1, 'Email is required')
  .email('Invalid email address')
  .regex(REGEX_PATTERNS.EMAIL, 'Invalid email format');

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(
    REGEX_PATTERNS.PASSWORD,
    'Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character'
  );

export const idSchema = z
  .string()
  .min(1, 'ID is required');

export const paginationQuerySchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['ASC', 'DESC']).optional(),
});

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;
