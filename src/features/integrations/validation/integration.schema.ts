import { z } from 'zod';

export const connectIntegrationSchema = z.object({
  providerId: z
    .union([z.number(), z.string()])
    .refine((val) => Boolean(val), { message: 'Provider selection is required' }),
  displayName: z
    .string()
    .min(2, 'Display name must be at least 2 characters')
    .optional(),
  accessToken: z
    .string()
    .min(5, 'Access token is required')
    .optional(),
});

export type ConnectIntegrationFormData = z.infer<typeof connectIntegrationSchema>;

export const mapRepositorySchema = z.object({
  externalResourceId: z
    .string()
    .min(1, 'Repository ID is required'),
  name: z
    .string()
    .min(1, 'Repository name is required'),
  fullName: z
    .string()
    .min(1, 'Full repository path is required'),
  defaultBranch: z.string().optional(),
});

export type MapRepositoryFormData = z.infer<typeof mapRepositorySchema>;
