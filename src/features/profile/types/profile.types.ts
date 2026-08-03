export interface UserProfile {
  id: number | string;
  name?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  username?: string;
  mobileNo?: string;
  mobileNoCountryCode?: string;
  gender?: string;
  address?: string;
  role?: { id: number; name: string; slug: string } | string;
  avatarUrl?: string;
  avatar?: { url?: string; id?: number };
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateProfilePayload {
  name?: string;
  username?: string;
  mobileNo?: string;
  mobileNoCountryCode?: string;
  gender?: string;
  address?: string;
}

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}
