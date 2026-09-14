import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { WifiOff } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      id="pwa-offline-indicator"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-2xl bg-[#8D5B4C] text-white px-3.5 py-2 text-xs font-semibold shadow-lg border border-white/20 animate-fade-in"
    >
      <WifiOff className="w-4 h-4 text-[#FFD1D8]" />
      <span>離線模式中 — 目前使用本機快取與資料</span>
    </div>
  );
};
