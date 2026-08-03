import React, { forwardRef } from 'react';
import { Select } from '@/shared/components/ui/Select';
import { COUNTRIES } from '@/features/organization/constants';

export interface CountrySelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const CountrySelect = forwardRef<HTMLSelectElement, CountrySelectProps>(
  ({ label = 'Country *', error, ...props }, ref) => {
    return (
      <Select
        ref={ref}
        label={label}
        options={COUNTRIES}
        placeholder="Select Primary Country"
        error={error}
        {...props}
      />
    );
  }
);

CountrySelect.displayName = 'CountrySelect';
