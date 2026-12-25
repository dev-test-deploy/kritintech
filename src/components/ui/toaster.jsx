import React from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';
import { useToast } from './use-toast';

export function Toaster() {
  const { toasts, dismiss } = useToast();

  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[100] flex max-h-screen w-full flex-col-reverse gap-2 sm:max-w-[420px] pointer-events-none px-4 sm:px-0"
      role="region"
      aria-label="Notifications"
    >
      {toasts
        .filter((t) => t.open !== false)
        .map(({ id, title, description, variant }) => {
          const isDestructive = variant === 'destructive';
          return (
            <div
              key={id}
              role="status"
              aria-live="polite"
              className={`pointer-events-auto relative flex w-full items-start justify-between gap-4 overflow-hidden rounded-2xl border p-5 shadow-2xl transition-all ${
                isDestructive
                  ? 'border-red-500/40 bg-red-950 text-white'
                  : 'border-slate-200 bg-white text-slate-900'
              }`}
            >
              <div className="flex items-start gap-3">
                {isDestructive ? (
                  <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="grid gap-1">
                  {title && <div className="text-sm font-bold">{title}</div>}
                  {description && (
                    <div
                      className={`text-sm leading-relaxed ${
                        isDestructive ? 'text-red-100' : 'text-slate-600'
                      }`}
                    >
                      {description}
                    </div>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => dismiss(id)}
                aria-label="Close notification"
                className={`rounded-md p-1 transition-colors ${
                  isDestructive
                    ? 'text-red-200 hover:text-white'
                    : 'text-slate-400 hover:text-slate-700'
                }`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
    </div>
  );
}
