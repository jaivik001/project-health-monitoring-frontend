import { forwardRef } from 'react';
import { Checkbox, CheckboxProps } from '../../../shared/components/ui/Checkbox';

export const RememberMeCheckbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (props, ref) => {
    return (
      <Checkbox
        ref={ref}
        label="Remember me on this device"
        {...props}
      />
    );
  }
);

RememberMeCheckbox.displayName = 'RememberMeCheckbox';
