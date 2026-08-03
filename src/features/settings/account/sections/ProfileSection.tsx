import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Phone, Shield, Building, Calendar, Save } from 'lucide-react';
import { UserProfileData } from '../types/account.types';
import { updateProfileSchema, UpdateProfileFormData } from '../validation/account.validation';
import { ProfileImageUploader } from '../components/ProfileImageUploader';
import { useUpdateProfileMutation } from '../hooks/useUpdateProfileMutation';
import { useAccountUiStore } from '../stores/accountUiStore';
import { Badge } from '@/shared/components/ui/Badge';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';

export interface ProfileSectionProps {
  profile: UserProfileData;
}

export function ProfileSection({ profile }: ProfileSectionProps) {
  const updateMutation = useUpdateProfileMutation();
  const setHasUnsavedChanges = useAccountUiStore((s) => s.setHasUnsavedChanges);
  const imagePreviewUrl = useAccountUiStore((s) => s.imagePreviewUrl);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<UpdateProfileFormData>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: {
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      phone: profile.phone || '',
    },
  });

  useEffect(() => {
    reset({
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      phone: profile.phone || '',
    });
  }, [profile, reset]);

  useEffect(() => {
    setHasUnsavedChanges(isDirty);
    return () => setHasUnsavedChanges(false);
  }, [isDirty, setHasUnsavedChanges]);

  const formatDate = (timeStr?: string) => {
    if (!timeStr) return 'N/A';
    try {
      const date = new Date(timeStr);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return timeStr;
    }
  };

  const onSubmit = (data: UpdateProfileFormData) => {
    updateMutation.mutate({
      ...data,
      avatarUrl: imagePreviewUrl || profile.avatarUrl,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* 1. Profile Picture Uploader */}
      <ProfileImageUploader
        currentAvatarUrl={profile.avatarUrl}
        name={`${profile.firstName} ${profile.lastName}`}
      />

      {/* 2. Editable Profile Fields */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100 dark:border-gray-800 pb-2">
          Personal Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Name */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              First Name <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('firstName')}
              placeholder="Alex"
              error={errors.firstName?.message}
              className="text-xs"
            />
          </div>

          {/* Last Name */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              Last Name <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('lastName')}
              placeholder="Vance"
              error={errors.lastName?.message}
              className="text-xs"
            />
          </div>

          {/* Phone Number */}
          <div className="space-y-1 md:col-span-2">
            <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-gray-400" /> Phone Number
            </label>
            <Input
              {...register('phone')}
              placeholder="+1 (555) 234-5678"
              error={errors.phone?.message}
              className="text-xs"
            />
          </div>
        </div>
      </div>

      {/* 3. Read-Only Account Badges & Metadata */}
      <div className="space-y-4 pt-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-100 dark:border-gray-800 pb-2">
          Account & Security Metadata (Read-Only)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Email (Read-Only) */}
          <div className="p-3 rounded-lg border border-gray-200/80 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-900/40 space-y-1">
            <span className="text-[10px] font-semibold text-gray-500 uppercase flex items-center gap-1">
              <Mail className="h-3 w-3" /> Email Address
            </span>
            <p className="text-xs font-mono font-bold text-gray-900 dark:text-gray-100">{profile.email}</p>
          </div>

          {/* Role (Read-Only) */}
          <div className="p-3 rounded-lg border border-gray-200/80 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-900/40 space-y-1">
            <span className="text-[10px] font-semibold text-gray-500 uppercase flex items-center gap-1">
              <Shield className="h-3 w-3" /> System Role
            </span>
            <div>
              <Badge variant="brand" size="sm">{profile.role}</Badge>
            </div>
          </div>

          {/* Organization (Read-Only) */}
          <div className="p-3 rounded-lg border border-gray-200/80 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-900/40 space-y-1">
            <span className="text-[10px] font-semibold text-gray-500 uppercase flex items-center gap-1">
              <Building className="h-3 w-3" /> Organization
            </span>
            <p className="text-xs font-bold text-gray-900 dark:text-gray-100">{profile.organizationName || 'Acme Enterprises'}</p>
          </div>

          {/* Created Date & Last Login */}
          <div className="p-3 rounded-lg border border-gray-200/80 dark:border-gray-800 bg-gray-50/60 dark:bg-gray-900/40 space-y-1">
            <span className="text-[10px] font-semibold text-gray-500 uppercase flex items-center gap-1">
              <Calendar className="h-3 w-3" /> Member Since
            </span>
            <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
              {formatDate(profile.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
        <Button
          type="submit"
          disabled={(!isDirty && !imagePreviewUrl) || updateMutation.isPending}
          className="gap-2 font-semibold shadow-sm"
        >
          <Save className="h-4 w-4" />
          {updateMutation.isPending ? 'Saving...' : 'Save Profile Changes'}
        </Button>
      </div>
    </form>
  );
}
