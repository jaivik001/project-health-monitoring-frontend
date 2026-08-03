import { z } from 'zod';

export const organizationSettingsSchema = z.object({
  name: z.string().min(2, 'Organization name must be at least 2 characters'),
  logoUrl: z.string().url('Invalid URL format').optional().or(z.literal('')),
  website: z.string().url('Invalid website URL').optional().or(z.literal('')),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().optional(),
  timezone: z.string().min(1, 'Timezone is required'),
  currency: z.string().min(1, 'Currency is required'),
  dateFormat: z.string().min(1, 'Date format is required'),
});

export type OrganizationSettingsFormData = z.infer<typeof organizationSettingsSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(6, 'Current password must be at least 6 characters'),
    newPassword: z.string().min(8, 'New password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Confirm password must be at least 8 characters'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'New password and Confirm password do not match',
    path: ['confirmPassword'],
  });

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

export const userPreferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']),
  language: z.string(),
  timezone: z.string(),
  dateFormat: z.string(),
  emailNotifications: z.boolean(),
  slackNotifications: z.boolean(),
});

export type UserPreferencesFormData = z.infer<typeof userPreferencesSchema>;
