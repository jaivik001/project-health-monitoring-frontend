import { z } from 'zod';

export const assignClientSchema = z.object({
  userId: z
    .union([z.number(), z.string()])
    .refine((val) => Boolean(val), { message: 'Please select an existing organization client' }),
  clientType: z.enum([
    'PRIMARY_CONTACT',
    'STAKEHOLDER',
    'TECHNICAL_CONTACT',
    'BILLING_CONTACT',
  ]),
  joinedAt: z
    .string()
    .min(1, 'Assigned date is required'),
  canSubmitFeedback: z.boolean().optional(),
});

export type AssignClientFormData = z.infer<typeof assignClientSchema>;

export const updateClientSchema = z.object({
  clientType: z.enum([
    'PRIMARY_CONTACT',
    'STAKEHOLDER',
    'TECHNICAL_CONTACT',
    'BILLING_CONTACT',
  ]),
  isActive: z.boolean().optional(),
  canSubmitFeedback: z.boolean().optional(),
  joinedAt: z.string().optional(),
  leftAt: z.string().optional(),
});

export type UpdateClientFormData = z.infer<typeof updateClientSchema>;
