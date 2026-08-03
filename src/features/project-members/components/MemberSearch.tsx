import { Search } from 'lucide-react';
import { Input } from '@/shared/components/ui/Input';

export interface MemberSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function MemberSearch({ value, onChange }: MemberSearchProps) {
  return (
    <div className="w-full sm:w-64">
      <Input
        placeholder="Search team members..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        leftIcon={<Search className="h-4 w-4 text-gray-400" />}
      />
    </div>
  );
}
