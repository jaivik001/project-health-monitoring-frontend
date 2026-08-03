import { useState } from 'react';
import { cn } from '../../lib/cn';

export interface AvatarProps {
  src?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function Avatar({ src, name, size = 'md', className }: AvatarProps) {
  const [imageError, setImageError] = useState(false);

  const getInitials = (strName?: string): string => {
    if (!strName || strName.includes('undefined')) return 'U';
    const parts = strName.trim().split(' ').filter((p) => p && p !== 'undefined');
    if (parts.length >= 2 && parts[0] && parts[1]) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    const cleanStr = strName.replace(/undefined/g, '').trim();
    return cleanStr.slice(0, 2).toUpperCase() || 'U';
  };

  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg',
  };

  return (
    <div
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-100 text-brand-700 font-semibold dark:bg-brand-900 dark:text-brand-300 border border-brand-200 dark:border-brand-800 select-none',
        sizes[size],
        className
      )}
    >
      {src && !imageError ? (
        <img
          src={src}
          alt={name || 'Avatar'}
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
}
