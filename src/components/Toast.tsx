import { ToastState } from '../types';

interface ToastProps {
  toast: ToastState;
}

export function Toast({ toast }: ToastProps) {
  return (
    <div
      id="toast"
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#2B211C]/95 backdrop-blur-xs text-[#FFFDF7] px-5 py-3 rounded-2xl text-xs font-semibold shadow-xl border border-[#D59233]/40 transition-all duration-200 flex items-center gap-2 pointer-events-none ${
        toast.show
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4'
      }`}
    >
      <span className="text-base">{toast.icon || '🐼'}</span>
      <span id="toast-message">{toast.message}</span>
    </div>
  );
}
