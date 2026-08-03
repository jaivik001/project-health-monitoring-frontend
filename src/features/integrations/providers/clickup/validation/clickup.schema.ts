import { z } from 'zod';

export const mapClickUpListSchema = z.object({
  workspaceId: z
    .union([z.number(), z.string()])
    .refine((val) => Boolean(val), { message: 'Workspace selection is required' }),
  spaceId: z
    .union([z.number(), z.string()])
    .refine((val) => Boolean(val), { message: 'Space selection is required' }),
  folderId: z
    .union([z.number(), z.string()])
    .optional(),
  listId: z
    .union([z.number(), z.string()])
    .refine((val) => Boolean(val), { message: 'ClickUp list selection is required' }),
});

export type MapClickUpListFormData = z.infer<typeof mapClickUpListSchema>;

export const connectClickUpSchema = z.object({
  accessToken: z
    .string()
    .min(5, 'Access token or OAuth authorization code is required'),
  displayName: z.string().optional(),
});

export type ConnectClickUpFormData = z.infer<typeof connectClickUpSchema>;
