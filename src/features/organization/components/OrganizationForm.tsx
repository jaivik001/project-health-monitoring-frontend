import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Building2, Mail, Phone, Globe, MapPin, ArrowRight, Save } from 'lucide-react';
import { organizationSchema, OrganizationFormData } from '@/features/organization/validation';
import { Organization, CreateOrganizationPayload } from '@/features/organization/types';
import { OrganizationLogoUploader } from './OrganizationLogoUploader';
import { CountrySelect } from './CountrySelect';
import { TimezoneSelect } from './TimezoneSelect';
import { IndustrySelect } from './IndustrySelect';
import { Input } from '@/shared/components/ui/Input';
import { Button } from '@/shared/components/ui/Button';
import { Select } from '@/shared/components/ui/Select';
import { DATE_FORMATS, CURRENCIES } from '@/features/organization/constants';
import { useUploadLogo } from '@/features/organization/api';

export interface OrganizationFormProps {
  initialData?: Organization | null;
  onSubmit: (payload: CreateOrganizationPayload) => void;
  isLoading?: boolean;
  submitButtonText?: string;
}

export function OrganizationForm({
  initialData,
  onSubmit,
  isLoading = false,
  submitButtonText = 'Complete Setup & Continue',
}: OrganizationFormProps) {
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(initialData?.logoUrl || null);
  const { mutateAsync: uploadLogo, isPending: isUploadingLogo } = useUploadLogo();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<OrganizationFormData>({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: initialData?.name || '',
      email: initialData?.email || '',
      phone: initialData?.phone || '',
      website: initialData?.website || '',
      industry: initialData?.industry || 'Software & Technology',
      country: initialData?.country || 'United States',
      state: initialData?.state || '',
      city: initialData?.city || '',
      timezone: initialData?.timezone || 'America/Los_Angeles',
      dateFormat: initialData?.dateFormat || 'YYYY-MM-DD',
      currency: initialData?.currency || 'USD',
      logoUrl: initialData?.logoUrl || '',
    },
  });

  const handleFormSubmit = async (data: OrganizationFormData) => {
    let logoMediaId = initialData?.logoMediaId;
    let finalLogoUrl = data.logoUrl || initialData?.logoUrl || undefined;

    if (logoFile) {
      try {
        const uploadRes = await uploadLogo(logoFile);
        if (uploadRes.logoMediaId) {
          logoMediaId = uploadRes.logoMediaId;
        }
        if (uploadRes.logoUrl) {
          finalLogoUrl = uploadRes.logoUrl;
        }
      } catch {
        // Proceed with form payload even if logo upload fails gracefully
      }
    }

    onSubmit({
      ...data,
      logoUrl: finalLogoUrl,
      logoMediaId,
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6" noValidate>
      {/* Section 1: Company Identity & Contact */}
      <div className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-gray-800">
          <Building2 className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Company Identity & Profile
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 space-y-4">
            <Input
              label="Organization Name *"
              placeholder="e.g. Acme SaaS Corporation"
              error={errors.name?.message}
              {...register('name')}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Company Email"
                type="email"
                placeholder="contact@acme.com"
                leftIcon={<Mail className="h-4 w-4 text-gray-400" />}
                error={errors.email?.message}
                {...register('email')}
              />
              <Input
                label="Company Phone"
                placeholder="+1 (555) 019-2834"
                leftIcon={<Phone className="h-4 w-4 text-gray-400" />}
                error={errors.phone?.message}
                {...register('phone')}
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <OrganizationLogoUploader
              value={logoPreview || undefined}
              onChange={(file, previewUrl) => {
                setLogoFile(file);
                setLogoPreview(previewUrl);
                if (previewUrl) setValue('logoUrl', previewUrl);
              }}
              disabled={isLoading || isUploadingLogo}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <Input
            label="Website URL"
            placeholder="https://acme.com"
            leftIcon={<Globe className="h-4 w-4 text-gray-400" />}
            error={errors.website?.message}
            {...register('website')}
          />

          <IndustrySelect
            error={errors.industry?.message}
            {...register('industry')}
          />
        </div>
      </div>

      {/* Section 2: Location & Regional Standards */}
      <div className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 shadow-2xs">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3 dark:border-gray-800">
          <MapPin className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Location & Regional Standards
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CountrySelect error={errors.country?.message} {...register('country')} />
          <Input label="State / Province" placeholder="California" {...register('state')} />
          <Input label="City" placeholder="San Francisco" {...register('city')} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <TimezoneSelect error={errors.timezone?.message} {...register('timezone')} />
          <Select
            label="Date Format"
            options={DATE_FORMATS}
            error={errors.dateFormat?.message}
            {...register('dateFormat')}
          />
          <Select
            label="Currency"
            options={CURRENCIES}
            error={errors.currency?.message}
            {...register('currency')}
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="flex justify-end pt-2">
        <Button
          type="submit"
          size="lg"
          isLoading={isLoading || isUploadingLogo}
          className="bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white shadow-lg shadow-brand-500/25 px-8"
          rightIcon={initialData ? <Save className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
        >
          {submitButtonText}
        </Button>
      </div>
    </form>
  );
}
