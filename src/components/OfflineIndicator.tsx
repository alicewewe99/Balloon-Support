import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { WifiOff } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      id="pwa-offline-indicator"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-[#2B211C] text-[#FFFDF7] px-3.5 py-2 text-xs font-semibold shadow-lg border border-[#D59233]/50"
    >
      <WifiOff className="w-4 h-4 text-[#D59233]" />
      <span>離線模式中 — 目前使用本機快取與資料</span>
    </div>
  );
};
