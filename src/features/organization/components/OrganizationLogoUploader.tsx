import React, { useRef, useState } from 'react';
import { UploadCloud, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { validateLogoFile } from '@/features/organization/utils';
import { MAX_LOGO_SIZE_MB } from '@/features/organization/constants';

export interface OrganizationLogoUploaderProps {
  value?: string;
  onChange?: (file: File | null, previewUrl: string | null) => void;
  disabled?: boolean;
}

export function OrganizationLogoUploader({
  value,
  onChange,
  disabled = false,
}: OrganizationLogoUploaderProps) {
  const [preview, setPreview] = useState<string | null>(value || null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    const validation = validateLogoFile(file);
    if (!validation.valid) {
      toast.error(validation.error || 'Invalid logo image file');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    if (onChange) {
      onChange(file, objectUrl);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (onChange) {
      onChange(null, null);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300">
        Organization Logo
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        tabIndex={disabled ? -1 : 0}
        role="button"
        aria-label="Upload organization logo"
        className={`relative flex min-h-[148px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-4 text-center transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 ${
          isDragging
            ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-950/40'
            : 'border-gray-200 bg-gray-50/60 hover:border-brand-300 hover:bg-gray-100/80 dark:border-gray-800 dark:bg-gray-900/60 dark:hover:border-brand-700'
        } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".png,.jpg,.jpeg,image/png,image/jpeg"
          onChange={handleInputChange}
          disabled={disabled}
          className="hidden"
          aria-hidden="true"
        />

        {preview ? (
          <div className="relative flex flex-col items-center gap-3">
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-gray-200 bg-white p-1 shadow-md dark:border-gray-800 dark:bg-gray-950">
              <img
                src={preview}
                alt="Organization logo preview"
                className="h-full w-full object-contain rounded-xl"
              />
              {!disabled && (
                <button
                  type="button"
                  onClick={handleRemove}
                  className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow-md hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                  aria-label="Remove logo"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
              Click or drag to replace logo
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400 shadow-xs">
              <UploadCloud className="h-5 w-5" />
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">
                Click to upload <span className="font-normal text-gray-500">or drag & drop</span>
              </p>
              <p className="text-[11px] text-gray-400 dark:text-gray-500">
                PNG, JPG or JPEG (Max {MAX_LOGO_SIZE_MB} MB)
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
