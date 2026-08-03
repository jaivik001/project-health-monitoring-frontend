import { Search } from 'lucide-react';
import { Input } from '@/shared/components/ui/Input';

export interface ClientSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ClientSearch({ value, onChange }: ClientSearchProps) {
  return (
    <div className="w-full sm:w-64">
      <Input
        placeholder="Search project clients..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        leftIcon={<Search className="h-4 w-4 text-gray-400" />}
      />
    </div>
  );
}
