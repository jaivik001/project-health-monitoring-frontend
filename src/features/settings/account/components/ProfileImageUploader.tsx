import { useRef, ChangeEvent } from 'react';
import { Upload, Trash2, Camera, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { IMAGE_UPLOAD_CONSTRAINTS } from '../constants/account.constants';
import { useAccountUiStore } from '../stores/accountUiStore';
import { useUploadProfileImageMutation } from '../hooks/useUploadProfileImageMutation';
import { Avatar } from '@/shared/components/ui/Avatar';
import { Button } from '@/shared/components/ui/Button';

export interface ProfileImageUploaderProps {
  currentAvatarUrl?: string;
  name?: string;
  onAvatarChange?: (newUrl: string | null) => void;
}

export function ProfileImageUploader({
  currentAvatarUrl,
  name = 'User',
  onAvatarChange,
}: ProfileImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { imagePreviewUrl, setImagePreviewUrl } = useAccountUiStore();
  const uploadMutation = useUploadProfileImageMutation();

  const displayUrl = imagePreviewUrl || currentAvatarUrl;

  const handleFileSelected = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (max 2MB)
    if (file.size > IMAGE_UPLOAD_CONSTRAINTS.MAX_SIZE_BYTES) {
      toast.error('Image size must be less than 2 MB');
      return;
    }

    // Validate type (PNG, JPEG, JPG)
    if (!IMAGE_UPLOAD_CONSTRAINTS.ACCEPTED_FORMATS.includes(file.type)) {
      toast.error('Invalid format. Please upload PNG, JPEG, or JPG');
      return;
    }

    // Local preview
    const localUrl = URL.createObjectURL(file);
    setImagePreviewUrl(localUrl);

    // Trigger upload mutation
    uploadMutation.mutate(file, {
      onSuccess: (data) => {
        const finalUrl = data.avatarUrl || localUrl;
        setImagePreviewUrl(finalUrl);
        onAvatarChange?.(finalUrl);
      },
    });
  };

  const handleRemove = () => {
    setImagePreviewUrl(null);
    onAvatarChange?.(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    toast.success('Profile picture removed');
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40">
      {/* Avatar Image Preview */}
      <div className="relative shrink-0 group">
        <Avatar src={displayUrl || undefined} name={name} size="xl" />
        {uploadMutation.isPending && (
          <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
            <Loader2 className="h-6 w-6 text-white animate-spin" />
          </div>
        )}
      </div>

      {/* Upload Controls & Instructions */}
      <div className="space-y-2 text-center sm:text-left flex-1 min-w-0">
        <div>
          <h4 className="text-xs font-bold text-gray-900 dark:text-gray-100 flex items-center justify-center sm:justify-start gap-1">
            <Camera className="h-3.5 w-3.5 text-brand-500" /> Profile Picture
          </h4>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
            PNG, JPG or JPEG. Maximum file size 2 MB.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept={IMAGE_UPLOAD_CONSTRAINTS.ACCEPTED_FORMATS.join(',')}
          onChange={handleFileSelected}
          className="hidden"
        />

        <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploadMutation.isPending}
            className="text-xs font-semibold gap-1.5"
          >
            <Upload className="h-3.5 w-3.5" />
            {displayUrl ? 'Replace Picture' : 'Upload Picture'}
          </Button>

          {displayUrl && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRemove}
              disabled={uploadMutation.isPending}
              className="text-xs text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/40 gap-1.5"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
