import { getClientAvatarColor, getClientInitials } from '@/features/project-clients/utils';

export interface ClientAvatarProps {
  firstName?: string;
  lastName?: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ClientAvatar({
  firstName,
  lastName,
  avatarUrl,
  size = 'md',
  className = '',
}: ClientAvatarProps) {
  const initials = getClientInitials(firstName, lastName);
  const fullName = [firstName, lastName].filter(Boolean).join(' ') || 'Client';
  const bgColor = getClientAvatarColor(fullName);

  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-16 w-16 text-xl',
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full font-bold text-white shadow-2xs shrink-0 border border-white/20 dark:border-gray-800/80 ${sizeClasses[size]} ${className}`}
      style={{ backgroundColor: avatarUrl ? undefined : bgColor }}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={fullName}
          className="h-full w-full object-cover rounded-full"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
