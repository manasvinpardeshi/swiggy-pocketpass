import React from 'react';
import { CheckCircle2, Info, Sparkles, X } from 'lucide-react';
import { usePocketPass } from '../context/PocketPassContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = usePocketPass();

  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-20 left-4 right-4 z-50 flex flex-col items-end gap-2 sm:bottom-6 sm:left-auto sm:right-6"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const tone =
          toast.tone === 'success'
            ? {
                icon: CheckCircle2,
                ring: 'border-[#1BA672]/25 bg-[#1B1C24] text-white',
                badge: 'text-[#39D99A]',
              }
            : toast.tone === 'orange'
            ? {
                icon: Sparkles,
                ring: 'border-[#FF5200]/30 bg-[#1B1C24] text-white',
                badge: 'text-[#FF8A50]',
              }
            : {
                icon: Info,
                ring: 'border-white/15 bg-[#1B1C24] text-white',
                badge: 'text-[#93C5FD]',
              };
        const Icon = tone.icon;

        return (
          <div
            key={toast.id}
            className={`animate-fade-up pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border p-3.5 shadow-2xl shadow-black/20 ${tone.ring}`}
          >
            <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${tone.badge}`} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-extrabold leading-tight">{toast.title}</p>
              {toast.subtitle && (
                <p className="mt-0.5 text-[12px] text-white/75 leading-snug">{toast.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-lg p-1 text-white/55 transition hover:bg-white/10 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
