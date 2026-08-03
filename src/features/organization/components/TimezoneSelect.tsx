import React, { forwardRef } from 'react';
import { Select } from '@/shared/components/ui/Select';
import { TIMEZONES } from '@/features/organization/constants';

export interface TimezoneSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const TimezoneSelect = forwardRef<HTMLSelectElement, TimezoneSelectProps>(
  ({ label = 'Timezone *', error, ...props }, ref) => {
    return (
      <Select
        ref={ref}
        label={label}
        options={TIMEZONES}
        placeholder="Select Primary Timezone"
        error={error}
        {...props}
      />
    );
  }
);

TimezoneSelect.displayName = 'TimezoneSelect';
