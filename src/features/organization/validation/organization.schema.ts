import { z } from 'zod';

const phoneRegex = /^(\+?\d{1,4}[\s-]?)?\(?\d{1,4}\)?[\s-]?\d{1,4}[\s-]?\d{1,9}$/;

export const organizationSchema = z.object({
  name: z
    .string()
    .min(1, 'Organization name is required')
    .min(3, 'Organization name must be at least 3 characters')
    .max(255, 'Organization name cannot exceed 255 characters'),
  email: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine((val) => !val || z.string().email().safeParse(val).success, {
      message: 'Please enter a valid company email address (e.g. contact@acme.com)',
    }),
  phone: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine((val) => !val || phoneRegex.test(val), {
      message: 'Please enter a valid phone number (e.g. +1 555-019-2834)',
    }),
  website: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine(
      (val) =>
        !val ||
        /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/.test(val),
      {
        message: 'Please enter a valid website URL (e.g. https://acme.com)',
      }
    ),
  industry: z.string().optional(),
  country: z.string().min(1, 'Please select your primary country'),
  state: z.string().optional(),
  city: z.string().optional(),
  timezone: z.string().min(1, 'Please select your organization primary timezone'),
  dateFormat: z.string().optional(),
  currency: z.string().optional(),
  logoUrl: z.string().optional(),
});

export type OrganizationFormData = z.infer<typeof organizationSchema>;
