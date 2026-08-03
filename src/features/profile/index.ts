// Public API for the profile feature
export { ProfilePage } from './pages/ProfilePage';
export type { UserProfile, UpdateProfilePayload, ChangePasswordPayload } from './types/profile.types';
export {
  useProfileQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
  PROFILE_QUERY_KEYS,
} from './api/profileApi';
