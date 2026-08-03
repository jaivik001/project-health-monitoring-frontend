import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Input, InputProps } from './Input';
import { useDebounce } from '../../hooks/useDebounce';

export interface SearchInputProps extends Omit<InputProps, 'onChange'> {
  onSearch: (value: string) => void;
  debounceMs?: number;
  initialValue?: string;
}

export function SearchInput({
  onSearch,
  debounceMs = 300,
  initialValue = '',
  placeholder = 'Search...',
  ...props
}: SearchInputProps) {
  const [searchTerm, setSearchTerm] = useState(initialValue);
  const debouncedValue = useDebounce(searchTerm, debounceMs);

  useEffect(() => {
    onSearch(debouncedValue);
  }, [debouncedValue, onSearch]);

  return (
    <Input
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder={placeholder}
      leftIcon={<Search className="h-4 w-4" />}
      rightIcon={
        searchTerm ? (
          <button
            type="button"
            onClick={() => setSearchTerm('')}
            className="hover:text-gray-600 dark:hover:text-gray-200"
          >
            <X className="h-4 w-4" />
          </button>
        ) : undefined
      }
      {...props}
    />
  );
}
