import { useState } from 'react';

export interface ConfirmDialogConfig {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'primary';
  onConfirm: () => Promise<void> | void;
}

export function useConfirmDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [config, setConfig] = useState<ConfirmDialogConfig | null>(null);

  const confirm = (dialogConfig: ConfirmDialogConfig) => {
    setConfig(dialogConfig);
    setIsOpen(true);
  };

  const handleClose = () => {
    if (isLoading) return;
    setIsOpen(false);
    setConfig(null);
  };

  const handleConfirm = async () => {
    if (!config) return;
    try {
      setIsLoading(true);
      await config.onConfirm();
      setIsOpen(false);
      setConfig(null);
    } catch (error) {
      console.error('Error during confirm dialog action:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isOpen,
    isLoading,
    config,
    confirm,
    handleClose,
    handleConfirm,
  };
}
