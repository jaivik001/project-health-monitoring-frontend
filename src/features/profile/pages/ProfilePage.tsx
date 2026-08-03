import { useState, useRef, useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Loader2,
  CheckCircle2,
  AlertCircle,
  UserCircle2,
  Building2,
  Calendar,
} from 'lucide-react';
import { PageContainer } from '@/shared/components/layout/PageContainer';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { Avatar } from '@/shared/components/ui/Avatar';
import { useAuthStore } from '@/shared/stores/authStore';
import { cn } from '@/shared/lib/cn';
import { useProfileQuery, useUpdateProfileMutation, useChangePasswordMutation } from '../api/profileApi';
import { UserProfile } from '../types/profile.types';

// ---------------------------------------------------------------------------
// Validation Schemas
// ---------------------------------------------------------------------------
const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(80),
  username: z.string().min(2, 'Username must be at least 2 characters').max(40).optional().or(z.literal('')),
  mobileNoCountryCode: z.string().optional().or(z.literal('')),
  mobileNo: z.string().optional().or(z.literal('')),
  gender: z.enum(['male', 'female', 'other', '']).optional(),
  address: z.string().max(200).optional().or(z.literal('')),
});

const passwordSchema = z
  .object({
    oldPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(8, 'New password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your new password'),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type ProfileFormData = z.infer<typeof profileSchema>;
type PasswordFormData = z.infer<typeof passwordSchema>;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function getDisplayName(profile: UserProfile): string {
  if (profile.name) return profile.name;
  const parts = [profile.firstName, profile.lastName].filter((p): p is string => Boolean(p));
  return parts.join(' ') || profile.email.split('@')[0] || profile.email;
}

function getRoleName(profile: UserProfile): string {
  if (!profile.role) return 'Member';
  if (typeof profile.role === 'string') return profile.role;
  return profile.role.name || profile.role.slug || 'Member';
}

function getAvatarUrl(profile: UserProfile): string | undefined {
  return profile.avatar?.url ?? profile.avatarUrl;
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
function SectionHeader({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="flex items-start gap-4 pb-5 border-b border-gray-100 dark:border-gray-800">
      <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300 shrink-0">
        {icon}
      </div>
      <div>
        <h2 className="text-base font-bold text-gray-900 dark:text-gray-100">{title}</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}

function InfoBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{value}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Avatar Upload Section
// ---------------------------------------------------------------------------
function AvatarUploadCard({
  profile,
  onAvatarChange,
}: {
  profile: UserProfile;
  onAvatarChange: (file: File) => void;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const displayName = getDisplayName(profile);
  const avatarUrl = preview ?? getAvatarUrl(profile);
  const roleName = getRoleName(profile);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return;
      const url = URL.createObjectURL(file);
      setPreview(url);
      onAvatarChange(file);
    },
    [onAvatarChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className="phm-card p-6 flex flex-col sm:flex-row items-center gap-6">
      {/* Avatar with overlay */}
      <div
        className={cn(
          'relative group cursor-pointer shrink-0',
          isDragging && 'ring-4 ring-brand-400 rounded-full'
        )}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        aria-label="Upload profile photo"
        onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
      >
        <Avatar src={avatarUrl} name={displayName} size="xl" className="ring-4 ring-white dark:ring-gray-900 shadow-lg" />
        <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Camera className="h-6 w-6 text-white" />
        </div>
        <div className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-brand-600 flex items-center justify-center shadow-md border-2 border-white dark:border-gray-900">
          <Camera className="h-4 w-4 text-white" />
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        aria-label="Profile photo file input"
        id="profile-avatar-upload"
      />

      {/* Info */}
      <div className="flex-1 min-w-0 text-center sm:text-left">
        <h2 className="text-xl font-extrabold text-gray-900 dark:text-gray-100 truncate">{displayName}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{profile.email}</p>
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 border border-brand-100 dark:border-brand-900">
            <ShieldCheck className="h-3.5 w-3.5" />
            {roleName}
          </span>
          {profile.createdAt && (
            <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
              <Calendar className="h-3.5 w-3.5" />
              Joined {new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </span>
          )}
        </div>
      </div>

      {/* Quick stats */}
      <div className="hidden lg:flex flex-col gap-3 pl-6 border-l border-gray-100 dark:border-gray-800 shrink-0">
        <InfoBadge label="Username" value={profile.username || '—'} />
        <InfoBadge label="Status" value={profile.isActive !== false ? 'Active' : 'Inactive'} />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Profile Info Form
// ---------------------------------------------------------------------------
function ProfileInfoForm({ profile }: { profile: UserProfile }) {
  const updateProfile = useUpdateProfileMutation();
  const [pendingAvatar, setPendingAvatar] = useState<File | undefined>();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: profile.name || [profile.firstName, profile.lastName].filter(Boolean).join(' ') || '',
      username: profile.username || '',
      mobileNoCountryCode: profile.mobileNoCountryCode || '',
      mobileNo: profile.mobileNo || '',
      gender: (profile.gender as ProfileFormData['gender']) || '',
      address: profile.address || '',
    },
  });

  // Reset when profile data changes
  useEffect(() => {
    reset({
      name: profile.name || [profile.firstName, profile.lastName].filter(Boolean).join(' ') || '',
      username: profile.username || '',
      mobileNoCountryCode: profile.mobileNoCountryCode || '',
      mobileNo: profile.mobileNo || '',
      gender: (profile.gender as ProfileFormData['gender']) || '',
      address: profile.address || '',
    });
  }, [profile, reset]);

  const onSubmit = (data: ProfileFormData) => {
    updateProfile.mutate({
      payload: {
        name: data.name,
        username: data.username || undefined,
        mobileNoCountryCode: data.mobileNoCountryCode || undefined,
        mobileNo: data.mobileNo || undefined,
        gender: data.gender || undefined,
        address: data.address || undefined,
      },
      avatar: pendingAvatar,
    });
  };

  return (
    <div className="phm-card p-6 space-y-6">
      <SectionHeader
        icon={<User className="h-5 w-5" />}
        title="Personal Information"
        subtitle="Update your name, contact details, and other personal info"
      />

      {/* Avatar upload inside form card for coherence */}
      <AvatarUploadCard profile={profile} onAvatarChange={(file) => setPendingAvatar(file)} />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Row 1: Full Name + Username */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            id="profile-name"
            label="Full Name"
            placeholder="Enter your full name"
            leftIcon={<User className="h-4 w-4" />}
            error={errors.name?.message}
            {...register('name')}
          />
          <Input
            id="profile-username"
            label="Username"
            placeholder="@username"
            leftIcon={<UserCircle2 className="h-4 w-4" />}
            error={errors.username?.message}
            {...register('username')}
          />
        </div>

        {/* Row 2: Email (read-only) */}
        <Input
          id="profile-email"
          label="Email Address"
          placeholder={profile.email}
          defaultValue={profile.email}
          leftIcon={<Mail className="h-4 w-4" />}
          disabled
          helperText="Email address cannot be changed from this page"
        />

        {/* Row 3: Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Input
            id="profile-country-code"
            label="Country Code"
            placeholder="+1"
            leftIcon={<Phone className="h-4 w-4" />}
            error={errors.mobileNoCountryCode?.message}
            className="sm:col-span-1"
            {...register('mobileNoCountryCode')}
          />
          <Input
            id="profile-mobile"
            label="Mobile Number"
            placeholder="555 234 5678"
            error={errors.mobileNo?.message}
            className="sm:col-span-2"
            {...register('mobileNo')}
          />
        </div>

        {/* Row 4: Gender + Address */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="w-full space-y-1.5">
            <label
              htmlFor="profile-gender"
              className="block text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300"
            >
              Gender
            </label>
            <select
              id="profile-gender"
              {...register('gender')}
              className={cn(
                'block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 transition-colors focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100',
                errors.gender && 'border-red-500'
              )}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other / Prefer not to say</option>
            </select>
            {errors.gender && <p className="text-xs text-red-600">{errors.gender.message}</p>}
          </div>

          <Input
            id="profile-address"
            label="Address"
            placeholder="Your city or address"
            leftIcon={<MapPin className="h-4 w-4" />}
            error={errors.address?.message}
            {...register('address')}
          />
        </div>

        {/* Submit */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100 dark:border-gray-800">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => { reset(); setPendingAvatar(undefined); }}
            disabled={!isDirty && !pendingAvatar}
          >
            Discard Changes
          </Button>
          <Button
            type="submit"
            size="sm"
            disabled={(!isDirty && !pendingAvatar) || updateProfile.isPending}
            className="gap-2 min-w-[140px]"
          >
            {updateProfile.isPending ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Saving…</>
            ) : (
              <><Save className="h-4 w-4" /> Save Changes</>
            )}
          </Button>
        </div>

        {/* Success feedback */}
        {updateProfile.isSuccess && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 text-sm border border-emerald-100 dark:border-emerald-900 animate-in fade-in">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span className="font-medium">Profile saved successfully!</span>
          </div>
        )}
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Change Password Form
// ---------------------------------------------------------------------------
function ChangePasswordForm() {
  const changePassword = useChangePasswordMutation();
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  });

  const onSubmit = (data: PasswordFormData) => {
    changePassword.mutate(data, {
      onSuccess: () => reset(),
    });
  };

  return (
    <div className="phm-card p-6 space-y-6">
      <SectionHeader
        icon={<Lock className="h-5 w-5" />}
        title="Change Password"
        subtitle="Use a strong password with at least 8 characters, including numbers and symbols"
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          id="profile-old-password"
          label="Current Password"
          type={showOld ? 'text' : 'password'}
          placeholder="Enter your current password"
          leftIcon={<Lock className="h-4 w-4" />}
          rightIcon={
            <button type="button" onClick={() => setShowOld((v) => !v)} tabIndex={-1} aria-label="Toggle password visibility">
              {showOld ? <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600" /> : <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600" />}
            </button>
          }
          error={errors.oldPassword?.message}
          {...register('oldPassword')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            id="profile-new-password"
            label="New Password"
            type={showNew ? 'text' : 'password'}
            placeholder="Min. 8 characters"
            leftIcon={<ShieldCheck className="h-4 w-4" />}
            rightIcon={
              <button type="button" onClick={() => setShowNew((v) => !v)} tabIndex={-1} aria-label="Toggle password visibility">
                {showNew ? <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600" /> : <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600" />}
              </button>
            }
            error={errors.newPassword?.message}
            {...register('newPassword')}
          />
          <Input
            id="profile-confirm-password"
            label="Confirm New Password"
            type={showConfirm ? 'text' : 'password'}
            placeholder="Re-enter new password"
            leftIcon={<ShieldCheck className="h-4 w-4" />}
            rightIcon={
              <button type="button" onClick={() => setShowConfirm((v) => !v)} tabIndex={-1} aria-label="Toggle password visibility">
                {showConfirm ? <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600" /> : <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600" />}
              </button>
            }
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
        </div>

        <div className="flex items-center justify-end pt-2 border-t border-gray-100 dark:border-gray-800">
          <Button
            type="submit"
            size="sm"
            disabled={!isDirty || changePassword.isPending}
            className="gap-2 min-w-[180px]"
          >
            {changePassword.isPending ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Updating…</>
            ) : (
              <><ShieldCheck className="h-4 w-4" /> Update Password</>
            )}
          </Button>
        </div>

        {changePassword.isSuccess && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 text-sm border border-emerald-100 dark:border-emerald-900 animate-in fade-in">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span className="font-medium">Password updated successfully!</span>
          </div>
        )}
        {changePassword.isError && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400 text-sm border border-red-100 dark:border-red-900">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>Failed to update password. Please verify your current password and try again.</span>
          </div>
        )}
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Account Meta Card
// ---------------------------------------------------------------------------
function AccountMetaCard({ profile }: { profile: UserProfile }) {
  const user = useAuthStore((s) => s.user);
  const organization = useAuthStore((s) => s.organization);

  return (
    <div className="phm-card p-6 space-y-4">
      <div className="flex items-center gap-2 text-sm font-bold text-gray-700 dark:text-gray-300">
        <Building2 className="h-4 w-4 text-brand-500" />
        Account Details
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800">
          <span className="text-xs text-gray-500">Organization</span>
          <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">
            {organization?.name || '—'}
          </span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800">
          <span className="text-xs text-gray-500">Role</span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
            {getRoleName(profile)}
          </span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800">
          <span className="text-xs text-gray-500">Email</span>
          <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 truncate max-w-[160px]">
            {user?.email || profile.email}
          </span>
        </div>
        <div className="flex items-center justify-between py-2">
          <span className="text-xs text-gray-500">Account Status</span>
          <span className={cn(
            'inline-flex items-center gap-1 text-xs font-semibold',
            profile.isActive !== false ? 'text-emerald-600' : 'text-red-500'
          )}>
            <span className={cn('h-1.5 w-1.5 rounded-full', profile.isActive !== false ? 'bg-emerald-500' : 'bg-red-500')} />
            {profile.isActive !== false ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Skeleton Loader
// ---------------------------------------------------------------------------
function ProfileSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="phm-card p-6 flex items-center gap-6">
        <div className="h-20 w-20 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-5 w-48 bg-gray-200 dark:bg-gray-800 rounded" />
          <div className="h-4 w-64 bg-gray-100 dark:bg-gray-800 rounded" />
          <div className="h-6 w-24 bg-gray-100 dark:bg-gray-800 rounded-full" />
        </div>
      </div>
      <div className="phm-card p-6 space-y-4">
        <div className="h-6 w-48 bg-gray-200 dark:bg-gray-800 rounded" />
        <div className="grid grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-10 bg-gray-100 dark:bg-gray-800 rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main ProfilePage
// ---------------------------------------------------------------------------
export function ProfilePage() {
  const { data: profile, isLoading, isError, refetch } = useProfileQuery();

  if (isLoading) {
    return (
      <PageContainer>
        <ProfileSkeleton />
      </PageContainer>
    );
  }

  if (isError || !profile) {
    return (
      <PageContainer>
        <div className="phm-card p-10 flex flex-col items-center justify-center text-center space-y-4">
          <div className="p-4 rounded-full bg-red-50 dark:bg-red-950/30">
            <AlertCircle className="h-8 w-8 text-red-500" />
          </div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Failed to Load Profile</h2>
          <p className="text-sm text-gray-500 max-w-sm">
            Could not retrieve your profile from the server. Please check your connection and try again.
          </p>
          <Button variant="outline" size="sm" onClick={() => refetch()} className="gap-2">
            <Loader2 className="h-4 w-4" /> Retry
          </Button>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="phm-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-brand-100/60 dark:border-brand-950">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300">
              <User className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 dark:text-gray-100">My Profile</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Manage your personal information, avatar, and account security
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Account Active</span>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left: main forms */}
          <div className="lg:col-span-2 space-y-6">
            <ProfileInfoForm profile={profile} />
            <ChangePasswordForm />
          </div>

          {/* Right: account meta sidebar */}
          <div className="space-y-4">
            <AccountMetaCard profile={profile} />

            {/* Tips card */}
            <div className="phm-card p-5 space-y-3">
              <div className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Security Tips</div>
              <ul className="space-y-2.5">
                {[
                  'Use a unique password not used elsewhere',
                  'Enable 2FA for enhanced security',
                  'Keep your contact info up to date',
                  'Review active sessions periodically',
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-500 shrink-0 mt-0.5" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
