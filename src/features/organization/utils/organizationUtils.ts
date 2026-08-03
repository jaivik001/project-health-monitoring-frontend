import {
  ALLOWED_LOGO_MIME_TYPES,
  MAX_LOGO_SIZE_BYTES,
  MAX_LOGO_SIZE_MB,
} from '@/features/organization/constants';

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export function validateLogoFile(file: File): FileValidationResult {
  if (!ALLOWED_LOGO_MIME_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file type. Only PNG, JPG, and JPEG images are allowed.',
    };
  }

  if (file.size > MAX_LOGO_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size exceeds maximum allowed size of ${MAX_LOGO_SIZE_MB} MB.`,
    };
  }

  return { valid: true };
}
