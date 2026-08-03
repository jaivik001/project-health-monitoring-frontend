import { Building2, Globe, Mail, Phone, MapPin, Calendar, Clock, DollarSign } from 'lucide-react';
import { Organization } from '@/features/organization/types';
import { Badge } from '@/shared/components/ui/Badge';

export interface OrganizationCardProps {
  organization: Organization;
}

export function OrganizationCard({ organization }: OrganizationCardProps) {
  return (
    <div className="phm-card space-y-6">
      {/* Top Profile Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300 font-bold text-xl overflow-hidden border border-brand-200 dark:border-brand-800 shrink-0 shadow-xs">
            {organization.logoUrl ? (
              <img
                src={organization.logoUrl}
                alt={`${organization.name} logo`}
                className="h-full w-full object-contain p-1"
              />
            ) : (
              <Building2 className="h-8 w-8 text-brand-600 dark:text-brand-400" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {organization.name}
            </h3>
            {organization.industry && (
              <p className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                {organization.industry}
              </p>
            )}
          </div>
        </div>

        <Badge variant={organization.status === 'INACTIVE' ? 'warning' : 'success'}>
          {organization.status || 'ACTIVE'}
        </Badge>
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {organization.email && (
          <div className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
            <Mail className="h-4 w-4 text-gray-400 shrink-0" />
            <span className="truncate">{organization.email}</span>
          </div>
        )}
        {organization.phone && (
          <div className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
            <Phone className="h-4 w-4 text-gray-400 shrink-0" />
            <span>{organization.phone}</span>
          </div>
        )}
        {organization.website && (
          <div className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
            <Globe className="h-4 w-4 text-gray-400 shrink-0" />
            <a
              href={organization.website.startsWith('http') ? organization.website : `https://${organization.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 hover:underline truncate dark:text-brand-400 font-medium"
            >
              {organization.website}
            </a>
          </div>
        )}
        {(organization.city || organization.state || organization.country) && (
          <div className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
            <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
            <span>{[organization.city, organization.state, organization.country].filter(Boolean).join(', ')}</span>
          </div>
        )}
        {organization.timezone && (
          <div className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
            <Clock className="h-4 w-4 text-gray-400 shrink-0" />
            <span>Timezone: <strong>{organization.timezone}</strong></span>
          </div>
        )}
        {organization.currency && (
          <div className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
            <DollarSign className="h-4 w-4 text-gray-400 shrink-0" />
            <span>Currency: <strong>{organization.currency}</strong></span>
          </div>
        )}
        {organization.dateFormat && (
          <div className="flex items-center gap-2.5 text-gray-600 dark:text-gray-400">
            <Calendar className="h-4 w-4 text-gray-400 shrink-0" />
            <span>Date Format: <strong>{organization.dateFormat}</strong></span>
          </div>
        )}
      </div>
    </div>
  );
}
