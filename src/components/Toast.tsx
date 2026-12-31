import { X } from 'lucide-react';

export interface ToastState {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-20 left-5 right-5 sm:left-auto sm:right-6 sm:bottom-[86px] z-50 flex justify-center sm:justify-end pointer-events-none"
    >
      <div className="toast-enter pointer-events-auto flex items-center gap-3 rounded-full bg-surface-dusk text-on-surface-dusk border border-rose/35 shadow-xl pl-4 pr-2 py-2 max-w-sm">
        <span className="font-body text-[13px] leading-[18px] text-on-surface-dusk truncate">
          {toast.message}
        </span>

        {toast.actionLabel && toast.onAction && (
          <button
            type="button"
            onClick={() => {
              toast.onAction?.();
              onDismiss();
            }}
            className="font-label text-[12px] font-semibold text-flame hover:text-rose transition-colors whitespace-nowrap shrink-0 px-1.5 py-0.5"
          >
            {toast.actionLabel}
          </button>
        )}

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="w-6 h-6 rounded-full flex items-center justify-center text-muted-dusk hover:text-on-surface-dusk hover:bg-rose/15 transition-colors shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
