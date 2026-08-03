import React, { forwardRef } from 'react';
import { Select } from '@/shared/components/ui/Select';
import { INDUSTRIES } from '@/features/organization/constants';

export interface IndustrySelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const IndustrySelect = forwardRef<HTMLSelectElement, IndustrySelectProps>(
  ({ label = 'Industry Sector', error, ...props }, ref) => {
    return (
      <Select
        ref={ref}
        label={label}
        options={INDUSTRIES}
        placeholder="Select Industry Sector"
        error={error}
        {...props}
      />
    );
  }
);

IndustrySelect.displayName = 'IndustrySelect';
