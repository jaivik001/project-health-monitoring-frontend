import { z } from 'zod';

export const assignMemberSchema = z.object({
  userId: z
    .union([z.number(), z.string()])
    .refine((val) => Boolean(val), { message: 'Please select an existing organization user' }),
  projectRoleId: z
    .union([z.number(), z.string()])
    .refine((val) => Boolean(val), { message: 'Please select a project role' }),
  joinedAt: z
    .string()
    .min(1, 'Joined date is required'),
  allocationPercentage: z
    .number()
    .min(1, 'Allocation percentage must be at least 1%')
    .max(100, 'Allocation percentage cannot exceed 100%')
    .optional(),
  isBillable: z.boolean().optional(),
});

export type AssignMemberFormData = z.infer<typeof assignMemberSchema>;

export const updateMemberSchema = z.object({
  projectRoleId: z
    .union([z.number(), z.string()])
    .refine((val) => Boolean(val), { message: 'Please select a project role' }),
  isActive: z.boolean().optional(),
  allocationPercentage: z
    .number()
    .min(1, 'Allocation percentage must be at least 1%')
    .max(100, 'Allocation percentage cannot exceed 100%')
    .optional(),
  joinedAt: z.string().optional(),
  leftAt: z.string().optional(),
  isBillable: z.boolean().optional(),
});

export type UpdateMemberFormData = z.infer<typeof updateMemberSchema>;
