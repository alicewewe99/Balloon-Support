import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Share, PlusSquare, CheckCircle, X } from 'lucide-react';

interface PWAInstallButtonProps {
  className?: string;
  variant?: 'compact' | 'full';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  className = '',
  variant = 'compact',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showAndroidGuide, setShowAndroidGuide] = useState(false);

  // If already running as an installed PWA
  if (isInstalled) {
    if (variant === 'full') {
      return (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#4E6E52]/10 border border-[#4E6E52]/30 text-[#4E6E52] text-xs font-bold">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>已安裝為 PWA 桌面應用程式</span>
        </div>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4E6E52] whitespace-nowrap shrink-0">
        <CheckCircle className="w-3.5 h-3.5" />
        已安裝
      </span>
    );
  }

  // Chromium / Android / Desktop flow (supports beforeinstallprompt)
  if (isInstallable) {
    if (variant === 'full') {
      return (
        <button
          id="pwa-install-full-btn"
          type="button"
          onClick={install}
          className={`w-full min-h-[48px] py-3 px-4 rounded-xl text-xs font-bold bg-[#EFE5D3] hover:bg-[#E7D8BE] border border-[#D59233]/70 text-[#2B211C] shadow-xs active:scale-[0.98] transition-all flex items-center justify-between cursor-pointer ${className}`}
        >
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="PWA 桌面圖示"
              className="w-8 h-8 rounded-lg shadow-xs border border-[#FFFDF7]"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <p className="text-xs font-bold text-[#2B211C]">一鍵安裝至桌面 (PWA)</p>
              <p className="text-[11px] text-[#6A5144]">將應用程式直接固定在手機或電腦桌面</p>
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-lg bg-[#FFFDF7] border border-[#D59233]/60 text-[#B83B2B] font-bold text-xs flex items-center gap-1 whitespace-nowrap shrink-0">
            <Download className="w-3.5 h-3.5" />
            安裝
          </span>
        </button>
      );
    }

    return (
      <button
        id="pwa-install-header-btn"
        type="button"
        onClick={install}
        className={`min-h-[40px] px-3 py-2 rounded-xl bg-[#EFE5D3] hover:bg-[#E7D8BE] border border-[#D59233]/60 text-[#2B211C] text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${className}`}
        title="安裝為 PWA 桌面應用程式"
      >
        <Download className="w-3.5 h-3.5 text-[#B83B2B]" />
        <span>安裝至桌面</span>
      </button>
    );
  }

  // iOS Safari flow
  if (isIOS) {
    return (
      <>
        {variant === 'full' ? (
          <button
            id="pwa-install-ios-full-btn"
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className={`w-full min-h-[48px] py-3 px-4 rounded-xl text-xs font-bold bg-[#EFE5D3] hover:bg-[#E7D8BE] border border-[#D59233]/70 text-[#2B211C] shadow-xs active:scale-[0.98] transition-all flex items-center justify-between cursor-pointer ${className}`}
          >
            <div className="flex items-center gap-3">
              <img
                src="/apple-touch-icon.png"
                alt="Apple Touch Icon"
                className="w-8 h-8 rounded-lg shadow-xs border border-[#FFFDF7]"
                referrerPolicy="no-referrer"
              />
              <div className="text-left">
                <p className="text-xs font-bold text-[#2B211C]">在 iPhone / iPad 加入主畫面</p>
                <p className="text-[11px] text-[#6A5144]">生成專屬桌面 App 圖示</p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-lg bg-[#FFFDF7] border border-[#D59233]/60 text-[#B83B2B] font-bold text-xs flex items-center gap-1 whitespace-nowrap shrink-0">
              <Share className="w-3.5 h-3.5" />
              教學
            </span>
          </button>
        ) : (
          <button
            id="pwa-install-ios-header-btn"
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className={`min-h-[40px] px-3 py-2 rounded-xl bg-[#EFE5D3] hover:bg-[#E7D8BE] border border-[#D59233]/60 text-[#2B211C] text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${className}`}
            title="在 iPhone 加入桌面主畫面"
          >
            <Share className="w-3.5 h-3.5 text-[#B83B2B]" />
            <span>加入主畫面</span>
          </button>
        )}

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B211C]/70 backdrop-blur-xs p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-3xl gouache-card p-6 shadow-2xl border-2 border-[#D59233]/60 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#DFCFB7]">
                <span className="text-xs font-bold text-[#B83B2B]">
                  iOS 桌面圖示安裝步驟
                </span>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="min-h-[40px] min-w-[40px] rounded-xl text-[#6A5144] hover:text-[#2B211C] hover:bg-[#EFE5D3] flex items-center justify-center cursor-pointer"
                  aria-label="關閉"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="my-3 flex flex-col items-center">
                <div className="w-20 h-20 rounded-[20px] overflow-hidden shadow-md border-2 border-[#FFFDF7]">
                  <img
                    src="/apple-touch-icon.png"
                    alt="桌面圖示預覽"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="mt-2 text-xs font-bold text-[#2B211C]">門診支持統計</p>
                <p className="text-[11px] text-[#6A5144]">專屬 PWA 桌面圖示</p>
              </div>

              <div className="bg-[#F6EFE2] p-3.5 rounded-2xl border border-[#DFCFB7] text-left text-xs space-y-2.5 my-4">
                <div className="flex items-start gap-2 text-[#2B211C]">
                  <span className="w-5 h-5 rounded-full bg-[#B83B2B] text-white flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">1</span>
                  <span>點擊 Safari 下方工具列中央的 <strong>「分享」按鈕 <Share className="inline w-3.5 h-3.5 mx-0.5 text-[#B83B2B]" /></strong></span>
                </div>
                <div className="flex items-start gap-2 text-[#2B211C]">
                  <span className="w-5 h-5 rounded-full bg-[#B83B2B] text-white flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">2</span>
                  <span>向下滾動並點選 <strong>「加入主畫面」 <PlusSquare className="inline w-3.5 h-3.5 mx-0.5 text-[#4E6E52]" /></strong></span>
                </div>
                <div className="flex items-start gap-2 text-[#2B211C]">
                  <span className="w-5 h-5 rounded-full bg-[#B83B2B] text-white flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">3</span>
                  <span>點擊右上角<strong>「新增」</strong>，即可在 iPhone 桌面上生成專屬圖示</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#B83B2B] text-white font-bold text-xs shadow-sm hover:bg-[#9E3122] transition-colors cursor-pointer"
              >
                我知道了
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // Fallback for desktop browsers when beforeinstallprompt has not triggered yet
  return (
    <>
      {variant === 'full' ? (
        <button
          id="pwa-guide-btn"
          type="button"
          onClick={() => setShowAndroidGuide(true)}
          className={`w-full min-h-[48px] py-3 px-4 rounded-xl text-xs font-bold bg-[#F6EFE2] hover:bg-[#EFE5D3] border border-[#DFCFB7] text-[#2B211C] shadow-xs active:scale-[0.98] transition-all flex items-center justify-between cursor-pointer ${className}`}
        >
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="PWA 桌面圖示"
              className="w-8 h-8 rounded-lg shadow-xs border border-[#FFFDF7]"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <p className="text-xs font-bold text-[#2B211C]">PWA 桌面圖示安裝指引</p>
              <p className="text-[11px] text-[#6A5144]">將應用程式安裝在瀏覽器或桌面</p>
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-lg bg-[#FFFDF7] border border-[#D59233]/60 text-[#B83B2B] font-bold text-xs flex items-center gap-1 whitespace-nowrap shrink-0">
            <Download className="w-3.5 h-3.5" />
            查看
          </span>
        </button>
      ) : (
        <button
          id="pwa-guide-header-btn"
          type="button"
          onClick={() => setShowAndroidGuide(true)}
          className={`min-h-[40px] px-3 py-2 rounded-xl bg-[#FFFDF7] hover:bg-[#EFE5D3] border border-[#D59233]/60 text-[#2B211C] text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 ${className}`}
          title="PWA 桌面圖示指引"
        >
          <Download className="w-3.5 h-3.5 text-[#B83B2B]" />
          <span>PWA 桌面</span>
        </button>
      )}

      {showAndroidGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B211C]/70 backdrop-blur-xs p-4"
          onClick={() => setShowAndroidGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl gouache-card p-6 shadow-2xl border-2 border-[#D59233]/60 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#DFCFB7]">
              <span className="text-xs font-bold text-[#B83B2B]">
                PWA 桌面圖示安裝指引
              </span>
              <button
                type="button"
                onClick={() => setShowAndroidGuide(false)}
                className="min-h-[40px] min-w-[40px] rounded-xl text-[#6A5144] hover:text-[#2B211C] hover:bg-[#EFE5D3] flex items-center justify-center cursor-pointer"
                aria-label="關閉"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-3 flex flex-col items-center">
              <div className="w-20 h-20 rounded-[20px] overflow-hidden shadow-md border-2 border-[#FFFDF7]">
                <img
                  src="/pwa-512x512.png"
                  alt="桌面圖示預覽"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mt-2 text-xs font-bold text-[#2B211C]">每週門診心理支持數量統計系統</p>
              <p className="text-[11px] text-[#6A5144]">專屬 PWA 桌面圖示</p>
            </div>

            <div className="bg-[#F6EFE2] p-3.5 rounded-2xl border border-[#DFCFB7] text-left text-xs space-y-2 my-4">
              <p className="text-[#2B211C] font-bold">如何在各裝置安裝：</p>
              <p className="text-[#6A5144]">
                • <strong className="text-[#2B211C]">Chrome / Edge 電腦版</strong>：點擊網址列右側的「安裝圖示」，即可固定在電腦桌面與工作列。
              </p>
              <p className="text-[#6A5144]">
                • <strong className="text-[#2B211C]">Android 手機</strong>：點擊 Chrome 右上角選單，選擇「安裝應用程式」或「新增至主畫面」。
              </p>
              <p className="text-[#6A5144]">
                • <strong className="text-[#2B211C]">iPhone / iPad</strong>：點擊 Safari 下方分享按鈕，選擇「加入主畫面」。
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAndroidGuide(false)}
              className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#B83B2B] text-white font-bold text-xs shadow-sm hover:bg-[#9E3122] transition-colors cursor-pointer"
            >
              我知道了
            </button>
          </div>
        </div>
      )}
    </>
  );
};
