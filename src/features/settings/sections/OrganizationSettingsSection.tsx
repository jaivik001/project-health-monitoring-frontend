import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Building2, Globe, Mail, Phone, Clock, DollarSign, Calendar, Save } from 'lucide-react';
import { OrganizationSettings } from '../types/settings.types';
import { organizationSettingsSchema, OrganizationSettingsFormData } from '../validation/settings.validation';
import { TIMEZONE_OPTIONS, CURRENCY_OPTIONS, DATE_FORMAT_OPTIONS } from '../constants/settings.constants';
import { useUpdateOrganizationSettingsMutation } from '../hooks/useUpdateOrganizationSettingsMutation';
import { useSettingsUiStore } from '../stores/settingsUiStore';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';

export interface OrganizationSettingsSectionProps {
  organization: OrganizationSettings;
}

export function OrganizationSettingsSection({ organization }: OrganizationSettingsSectionProps) {
  const updateMutation = useUpdateOrganizationSettingsMutation(organization.id);
  const setHasUnsavedChanges = useSettingsUiStore((s) => s.setHasUnsavedChanges);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<OrganizationSettingsFormData>({
    resolver: zodResolver(organizationSettingsSchema),
    defaultValues: {
      name: organization.name || '',
      logoUrl: organization.logoUrl || '',
      website: organization.website || '',
      email: organization.email || '',
      phone: organization.phone || '',
      timezone: organization.timezone || 'UTC',
      currency: organization.currency || 'USD',
      dateFormat: organization.dateFormat || 'YYYY-MM-DD',
    },
  });

  useEffect(() => {
    reset({
      name: organization.name || '',
      logoUrl: organization.logoUrl || '',
      website: organization.website || '',
      email: organization.email || '',
      phone: organization.phone || '',
      timezone: organization.timezone || 'UTC',
      currency: organization.currency || 'USD',
      dateFormat: organization.dateFormat || 'YYYY-MM-DD',
    });
  }, [organization, reset]);

  useEffect(() => {
    setHasUnsavedChanges(isDirty);
    return () => setHasUnsavedChanges(false);
  }, [isDirty, setHasUnsavedChanges]);

  const onSubmit = (data: OrganizationSettingsFormData) => {
    updateMutation.mutate(data, {
      onSuccess: () => {
        reset(data);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Building2 className="h-5 w-5 text-brand-600 dark:text-brand-400" />
            Organization Settings
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Manage your company workspace identity, contact information, and localization defaults
          </p>
        </div>
        <Button
          type="submit"
          disabled={!isDirty || updateMutation.isPending}
          className="gap-2 font-semibold shadow-sm"
        >
          <Save className="h-4 w-4" />
          {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Organization Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">
            Organization Name <span className="text-red-500">*</span>
          </label>
          <Input
            {...register('name')}
            placeholder="Acme Enterprises"
            error={errors.name?.message}
            className="text-xs"
          />
        </div>

        {/* Logo URL */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300">Logo Image URL</label>
          <Input
            {...register('logoUrl')}
            placeholder="https://example.com/logo.png"
            error={errors.logoUrl?.message}
            className="text-xs"
          />
        </div>

        {/* Website */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <Globe className="h-3.5 w-3.5 text-gray-400" /> Website
          </label>
          <Input
            {...register('website')}
            placeholder="https://acme.com"
            error={errors.website?.message}
            className="text-xs"
          />
        </div>

        {/* Contact Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <Mail className="h-3.5 w-3.5 text-gray-400" /> Contact Email
          </label>
          <Input
            {...register('email')}
            placeholder="admin@acme.com"
            error={errors.email?.message}
            className="text-xs"
          />
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <Phone className="h-3.5 w-3.5 text-gray-400" /> Phone Number
          </label>
          <Input
            {...register('phone')}
            placeholder="+1 (555) 000-0000"
            error={errors.phone?.message}
            className="text-xs"
          />
        </div>

        {/* Timezone */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-gray-400" /> Default Timezone
          </label>
          <select
            {...register('timezone')}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-900 focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {TIMEZONE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.timezone && <p className="text-xs text-red-500">{errors.timezone.message}</p>}
        </div>

        {/* Currency */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <DollarSign className="h-3.5 w-3.5 text-gray-400" /> Currency
          </label>
          <select
            {...register('currency')}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-900 focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {CURRENCY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Date Format */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-gray-400" /> Date Format
          </label>
          <select
            {...register('dateFormat')}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-900 focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            {DATE_FORMAT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </form>
  );
}
