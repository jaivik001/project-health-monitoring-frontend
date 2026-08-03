import { z } from 'zod';

export const projectSchema = z.object({
  name: z
    .string()
    .min(1, 'Project name is required')
    .min(3, 'Project name must be at least 3 characters')
    .max(255, 'Project name cannot exceed 255 characters'),
  projectKey: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine((val) => !val || /^[A-Z0-9_-]{2,20}$/i.test(val), {
      message: 'Project key must be 2-20 alphanumeric characters (e.g. PRJ, CRM)',
    }),
  description: z.string().optional(),
  status: z.enum(['PLANNING', 'ACTIVE', 'ON_HOLD', 'COMPLETED', 'ARCHIVED'], {
    required_error: 'Please select a project status',
  }),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
    required_error: 'Please select a project priority',
  }),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  healthWeight: z
    .number()
    .min(1, 'Weight must be at least 1')
    .max(100, 'Weight cannot exceed 100')
    .optional(),
  color: z.string().optional(),
});

export type ProjectFormData = z.infer<typeof projectSchema>;
