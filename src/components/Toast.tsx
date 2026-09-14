import { ToastState } from '../types';

interface ToastProps {
  toast: ToastState;
}

export function Toast({ toast }: ToastProps) {
  return (
    <div
      id="toast"
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#3D342E]/95 backdrop-blur-sm text-white px-5 py-3 rounded-2xl text-xs font-semibold shadow-xl transition-all duration-300 flex items-center gap-2 pointer-events-none ${
        toast.show
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4'
      }`}
    >
      <span className="text-base">{toast.icon || '🎈'}</span>
      <span id="toast-message">{toast.message}</span>
    </div>
  );
}
