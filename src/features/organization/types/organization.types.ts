export interface Organization {
  id: string | number;
  name: string;
  slug?: string;
  email?: string;
  phone?: string;
  website?: string;
  industry?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
  timezone?: string;
  dateFormat?: string;
  currency?: string;
  logoUrl?: string;
  logoMediaId?: number;
  status?: 'ACTIVE' | 'INACTIVE';
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateOrganizationPayload {
  name: string;
  email?: string;
  phone?: string;
  website?: string;
  industry?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  country: string;
  postalCode?: string;
  timezone: string;
  dateFormat?: string;
  currency?: string;
  logoUrl?: string;
  logoMediaId?: number;
}

export interface UpdateOrganizationPayload extends Partial<CreateOrganizationPayload> {
  id: string | number;
}

export interface UploadLogoResponse {
  logoUrl: string;
  logoMediaId?: number;
}

export interface SelectOption {
  label: string;
  value: string;
}
