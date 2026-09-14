import { useState } from 'react';
import {
  X,
  Download,
  Smartphone,
  Monitor,
  Sparkles,
  Check,
  Share2,
  ExternalLink,
} from 'lucide-react';
import { CatDesktopIcon } from './CatDesktopIcon';

interface DesktopIconModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function DesktopIconModal({
  isOpen,
  onClose,
  onToast,
}: DesktopIconModalProps) {
  const [downloadingSize, setDownloadingSize] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'install'>('preview');

  if (!isOpen) return null;

  // Convert SVG to PNG at target resolution or use pre-rendered files
  const handleDownloadPNG = async (size: number) => {
    setDownloadingSize(size);
    try {
      if (size === 512 || size === 192) {
        const fileUrl = size === 512 ? '/pwa-512x512.png' : '/pwa-192x192.png';
        const res = await fetch(fileUrl);
        const blob = await res.blob();
        const a = document.createElement('a');
        a.download = `每週門診心理支持_桌面圖示_${size}x${size}.png`;
        a.href = URL.createObjectURL(blob);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setDownloadingSize(null);
        onToast(`🎈 已成功下載 ${size}x${size} 高清桌面圖示！`);
        return;
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';

      // Load SVG from public URL
      const svgRes = await fetch('/cat-icon.svg');
      const svgText = await svgRes.text();
      const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      const blobURL = URL.createObjectURL(svgBlob);

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, size, size);
        canvas.toBlob((blob) => {
          if (!blob) return;
          const a = document.createElement('a');
          a.download = `每週門診心理支持_桌面圖示_${size}x${size}.png`;
          a.href = URL.createObjectURL(blob);
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(blobURL);
          setDownloadingSize(null);
          onToast(`🎈 已成功下載 ${size}x${size} 高清桌面圖示！`);
        }, 'image/png');
      };

      img.src = blobURL;
    } catch (err) {
      console.error(err);
      setDownloadingSize(null);
      // Fallback: direct svg download
      const a = document.createElement('a');
      a.href = '/cat-icon.svg';
      a.download = 'cat-desktop-icon.svg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      onToast('已下載向量圖示檔案！');
    }
  };

  const handleDownloadSVG = () => {
    const a = document.createElement('a');
    a.href = '/cat-icon.svg';
    a.download = '每週門診心理支持_桌面圖示.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    onToast('🎈 已成功下載 SVG 向量原檔！');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3D342E]/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[2.5rem] max-w-md w-full p-6 border-2 border-[#E3EDF7] text-center overflow-hidden flex flex-col max-h-[92vh] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-[#E3EDF7] mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#FFB5B5]/20 border border-[#FFB5B5]/30 flex items-center justify-center text-base shadow-xs">
              <span>🐱</span>
            </div>
            <div className="text-left">
              <h3 className="text-xs font-bold text-[#3D342E] flex items-center gap-1.5">
                氣球小貓 桌面圖示專區
              </h3>
              <p className="text-[9px] text-[#8D5B4C] font-semibold">
                依據您上傳的圖片 1:1 打造的高清桌面圖示
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#F3F6FA] text-[#8D5B4C] hover:text-[#3D342E] hover:bg-[#E3EDF7] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-[#F3F6FA] p-1 rounded-xl mb-4 border border-[#E3EDF7]">
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'preview'
                ? 'bg-white text-[#8D5B4C] shadow-xs'
                : 'text-[#8D5B4C]/70 hover:text-[#8D5B4C]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> 圖示預覽與下載
          </button>
          <button
            onClick={() => setActiveTab('install')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'install'
                ? 'bg-white text-[#8D5B4C] shadow-xs'
                : 'text-[#8D5B4C]/70 hover:text-[#8D5B4C]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> 加到手機/電腦桌面
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto no-scrollbar flex-1 space-y-4">
          {activeTab === 'preview' ? (
            <>
              {/* Realistic App Icon Display */}
              <div className="p-6 bg-gradient-to-b from-[#F3F6FA] to-white rounded-3xl border border-[#E3EDF7] flex flex-col items-center shadow-xs">
                {/* Desktop Icon Realistic Mockup */}
                <div className="relative group">
                  <div className="w-36 h-36 rounded-[28px] overflow-hidden shadow-2xl border border-white/60 ring-4 ring-[#FFB5B5]/25 group-hover:scale-105 transition-transform duration-300">
                    <CatDesktopIcon size={144} />
                  </div>
                  <span className="absolute -bottom-2 -right-2 bg-white text-[10px] font-bold text-[#8D5B4C] px-2 py-0.5 rounded-full border border-[#E3EDF7] shadow-sm flex items-center gap-1">
                    <span>❤️</span> 512px
                  </span>
                </div>

                <h4 className="mt-3 text-xs font-black text-[#3D342E]">
                  心理支持統計 App
                </h4>
                <p className="text-[10px] text-[#8D5B4C] mt-0.5 font-medium">
                  手握氣球的小虎斑貓咪，每天給您溫暖元氣！
                </p>

                {/* Simulated Dock / Home screen preview */}
                <div className="mt-4 pt-3 border-t border-[#E3EDF7] w-full flex items-center justify-center gap-3 opacity-90">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md border border-[#E3EDF7]">
                      <CatDesktopIcon size={40} />
                    </div>
                    <span className="text-[8px] text-[#8D5B4C] mt-1 font-semibold">
                      主畫面
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-7 h-7 rounded-lg overflow-hidden shadow-sm border border-[#E3EDF7]">
                      <CatDesktopIcon size={28} />
                    </div>
                    <span className="text-[8px] text-[#8D5B4C] mt-1 font-semibold">
                      分頁圖示
                    </span>
                  </div>
                </div>
              </div>

              {/* Download Buttons in Multiple Formats */}
              <div className="space-y-2 text-left">
                <p className="text-[11px] font-bold text-[#3D342E] flex items-center gap-1">
                  <Download className="w-3.5 h-3.5 text-[#FFB5B5]" /> 下載桌面圖示檔案
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleDownloadPNG(512)}
                    disabled={downloadingSize !== null}
                    className="py-2.5 px-3 rounded-xl bg-[#8D5B4C] text-white hover:bg-opacity-95 active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    {downloadingSize === 512 ? (
                      <span className="animate-spin text-xs">⏳</span>
                    ) : (
                      <Download className="w-3.5 h-3.5 text-amber-300" />
                    )}
                    512x512 高清 PNG
                  </button>

                  <button
                    onClick={() => handleDownloadPNG(256)}
                    disabled={downloadingSize !== null}
                    className="py-2.5 px-3 rounded-xl bg-[#F3F6FA] border border-[#B5E2FF] text-[#3D342E] hover:bg-[#E3EDF7] active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    {downloadingSize === 256 ? (
                      <span className="animate-spin text-xs">⏳</span>
                    ) : (
                      <Download className="w-3.5 h-3.5 text-[#8D5B4C]" />
                    )}
                    256x256 標準 PNG
                  </button>

                  <button
                    onClick={() => handleDownloadPNG(128)}
                    disabled={downloadingSize !== null}
                    className="py-2 px-3 rounded-xl bg-[#F3F6FA] border border-[#E3EDF7] text-[#3D342E] hover:bg-[#E3EDF7] active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    {downloadingSize === 128 ? (
                      <span className="animate-spin text-xs">⏳</span>
                    ) : (
                      <Download className="w-3 h-3 text-[#8D5B4C]" />
                    )}
                    128x128 圖示 PNG
                  </button>

                  <button
                    onClick={handleDownloadSVG}
                    className="py-2 px-3 rounded-xl bg-[#FFB5B5]/20 border border-[#FFB5B5]/40 text-[#8D5B4C] hover:bg-[#FFB5B5]/30 active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                  >
                    <Download className="w-3 h-3 text-[#8D5B4C]" />
                    SVG 向量無損檔
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Install Guides */
            <div className="space-y-3 text-left">
              {/* iPhone / iOS Guide */}
              <div className="p-3.5 bg-[#F3F6FA] rounded-2xl border border-[#E3EDF7]">
                <h5 className="text-xs font-bold text-[#3D342E] flex items-center gap-1.5 mb-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#FFB5B5]" /> iPhone / iPad
                  (Safari)
                </h5>
                <ol className="text-[11px] text-[#8D5B4C] space-y-1 list-decimal list-inside font-medium">
                  <li>
                    點擊瀏覽器底部的 <Share2 className="w-3 h-3 inline text-blue-500" />{' '}
                    <b>「分享」</b> 按鈕
                  </li>
                  <li>
                    向下滾動並點選 <b>「加入主畫面」</b>
                  </li>
                  <li>
                    點擊右上角「新增」，這隻可愛氣球貓咪就會出現在手機桌面！
                  </li>
                </ol>
              </div>

              {/* Android / Chrome Guide */}
              <div className="p-3.5 bg-[#F3F6FA] rounded-2xl border border-[#E3EDF7]">
                <h5 className="text-xs font-bold text-[#3D342E] flex items-center gap-1.5 mb-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-emerald-500" /> Android
                  (Chrome)
                </h5>
                <ol className="text-[11px] text-[#8D5B4C] space-y-1 list-decimal list-inside font-medium">
                  <li>點擊右上角「三個點選單」圖示</li>
                  <li>
                    選擇 <b>「安裝應用程式」</b> 或 <b>「加到主畫面」</b>
                  </li>
                  <li>確認後即自動在桌面生成獨立小貓圖示</li>
                </ol>
              </div>

              {/* Windows / Mac PC Guide */}
              <div className="p-3.5 bg-[#F3F6FA] rounded-2xl border border-[#E3EDF7]">
                <h5 className="text-xs font-bold text-[#3D342E] flex items-center gap-1.5 mb-1.5">
                  <Monitor className="w-3.5 h-3.5 text-[#B5E2FF]" /> Windows / Mac 電腦
                  (Chrome / Edge)
                </h5>
                <ol className="text-[11px] text-[#8D5B4C] space-y-1 list-decimal list-inside font-medium">
                  <li>
                    點選網址列最右側出現的 <b>「安裝」圖示</b>（或選單中的「安裝
                    心理支持統計」）
                  </li>
                  <li>即可在電腦桌面或 Dock 建立專屬氣球貓咪捷徑！</li>
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-[#E3EDF7]">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-[#F3F6FA] hover:bg-[#E3EDF7] text-[#8D5B4C] rounded-2xl text-xs font-bold transition-colors"
          >
            關閉視窗
          </button>
        </div>
      </div>
    </div>
  );
}
