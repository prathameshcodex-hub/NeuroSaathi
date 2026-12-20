import React, { useEffect } from 'react';
import { X, Info, CheckCircle2 } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  size?: 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  size = 'lg',
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const widthMap = {
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${widthMap[size]} max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-ivory-300 shadow-2xl`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-white/95 backdrop-blur-xs border-b border-ivory-200">
          <div>
            <h2 id="modal-heading" className="font-display text-xl sm:text-2xl font-bold text-navy-900">
              {title}
            </h2>
            {subtitle && <p className="text-sm sm:text-base text-navy-600 mt-1">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="min-w-12 min-h-12 rounded-2xl flex items-center justify-center bg-ivory-100 text-navy-700 hover:bg-ivory-200 hover:text-navy-900 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: ToggleSwitchProps) {
  return (
    <div
      className={`flex items-center justify-between gap-4 py-3 ${
        disabled ? 'opacity-55' : ''
      }`}
    >
      <div className="pr-2">
        <div className="font-medium text-base text-navy-900">{label}</div>
        {description && <p className="text-sm text-navy-600 mt-0.5 leading-relaxed">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex items-center shrink-0 min-w-[60px] min-h-12 px-1.5 rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed`}
      >
        <span
          className={`w-14 h-8 rounded-full transition-colors flex items-center px-1 ${
            checked ? 'bg-teal-700' : 'bg-ivory-300'
          }`}
        >
          <span
            className={`w-6 h-6 rounded-full bg-white shadow-sm transition-transform ${
              checked ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </span>
      </button>
    </div>
  );
}

export function DemoDataPill({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="inline-flex items-center gap-2 rounded-full bg-ivory-200/90 border border-ivory-300 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-navy-700"
      title="This profile uses sample names and activity."
    >
      <Info className="w-4 h-4 text-teal-700 shrink-0" />

      <span>{compact ? "Demo" : "Demo profile"}</span>
    </div>
  );
}
interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-dashed border-ivory-300 bg-ivory-50 px-6 py-12 text-center flex flex-col items-center justify-center">
      <div className="w-14 h-14 rounded-2xl bg-sage-100 text-teal-700 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-display text-lg font-bold text-navy-900">{title}</h3>
      <p className="text-base text-navy-600 max-w-md mt-1.5 leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 min-h-12 px-6 rounded-2xl bg-teal-700 text-white font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export function ToastNotification({
  message,
  onDismiss,
}: {
  message: string | null;
  onDismiss: () => void;
}) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 lg:bottom-6 right-4 sm:right-6 z-50 max-w-md rounded-2xl bg-navy-900 text-ivory-50 px-5 py-3.5 shadow-xl border border-white/10 flex items-center gap-3"
    >
      <CheckCircle2 className="w-5 h-5 text-sage-200 shrink-0" />
      <span className="text-sm sm:text-base font-medium">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-2 p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
