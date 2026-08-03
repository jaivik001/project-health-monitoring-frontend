import { SelectOption } from '@/features/organization/types';

export const MAX_LOGO_SIZE_MB = 2;
export const MAX_LOGO_SIZE_BYTES = MAX_LOGO_SIZE_MB * 1024 * 1024;
export const ALLOWED_LOGO_MIME_TYPES = ['image/png', 'image/jpeg', 'image/jpg'];
export const ALLOWED_LOGO_EXTENSIONS = ['.png', '.jpg', '.jpeg'];

export const INDUSTRIES: SelectOption[] = [
  { label: 'Software & Technology', value: 'Software & Technology' },
  { label: 'Financial Services & Fintech', value: 'Financial Services & Fintech' },
  { label: 'Healthcare & Life Sciences', value: 'Healthcare & Life Sciences' },
  { label: 'E-commerce & Retail', value: 'E-commerce & Retail' },
  { label: 'Manufacturing & Industrial', value: 'Manufacturing & Industrial' },
  { label: 'Consulting & Professional Services', value: 'Consulting & Professional Services' },
  { label: 'Education & EdTech', value: 'Education & EdTech' },
  { label: 'Media & Entertainment', value: 'Media & Entertainment' },
  { label: 'Telecommunications', value: 'Telecommunications' },
  { label: 'Other', value: 'Other' },
];

export const COUNTRIES: SelectOption[] = [
  { label: 'United States', value: 'United States' },
  { label: 'Canada', value: 'Canada' },
  { label: 'United Kingdom', value: 'United Kingdom' },
  { label: 'Germany', value: 'Germany' },
  { label: 'France', value: 'France' },
  { label: 'India', value: 'India' },
  { label: 'Australia', value: 'Australia' },
  { label: 'Japan', value: 'Japan' },
  { label: 'Singapore', value: 'Singapore' },
  { label: 'Brazil', value: 'Brazil' },
];

export const TIMEZONES: SelectOption[] = [
  { label: '(UTC-08:00) Pacific Time (US & Canada)', value: 'America/Los_Angeles' },
  { label: '(UTC-05:00) Eastern Time (US & Canada)', value: 'America/New_York' },
  { label: '(UTC+00:00) Greenwich Mean Time (London)', value: 'Europe/London' },
  { label: '(UTC+01:00) Central European Time (Berlin, Paris)', value: 'Europe/Berlin' },
  { label: '(UTC+05:30) India Standard Time (Kolkata, Mumbai)', value: 'Asia/Kolkata' },
  { label: '(UTC+08:00) Singapore Standard Time (Singapore)', value: 'Asia/Singapore' },
  { label: '(UTC+09:00) Japan Standard Time (Tokyo)', value: 'Asia/Tokyo' },
  { label: '(UTC+10:00) Australian Eastern Time (Sydney)', value: 'Australia/Sydney' },
];

export const DATE_FORMATS: SelectOption[] = [
  { label: 'YYYY-MM-DD (2026-08-01)', value: 'YYYY-MM-DD' },
  { label: 'MM/DD/YYYY (08/01/2026)', value: 'MM/DD/YYYY' },
  { label: 'DD/MM/YYYY (01/08/2026)', value: 'DD/MM/YYYY' },
  { label: 'MMM DD, YYYY (Aug 01, 2026)', value: 'MMM DD, YYYY' },
];

export const CURRENCIES: SelectOption[] = [
  { label: 'USD ($) - US Dollar', value: 'USD' },
  { label: 'EUR (€) - Euro', value: 'EUR' },
  { label: 'GBP (£) - British Pound', value: 'GBP' },
  { label: 'INR (₹) - Indian Rupee', value: 'INR' },
  { label: 'AUD ($) - Australian Dollar', value: 'AUD' },
  { label: 'CAD ($) - Canadian Dollar', value: 'CAD' },
  { label: 'JPY (¥) - Japanese Yen', value: 'JPY' },
];
