import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Share, PlusSquare, CheckCircle, X, Sparkles } from 'lucide-react';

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
        <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>已成功安裝為 PWA 桌面應用程式</span>
        </div>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-200">
        <CheckCircle className="w-3 h-3 text-emerald-600" />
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
          className={`w-full py-3 px-4 rounded-2xl text-xs font-bold tracking-wide bg-gradient-to-r from-[#FFB5B5]/30 to-[#B5E2FF]/30 hover:from-[#FFB5B5]/40 hover:to-[#B5E2FF]/40 border-2 border-[#B5E2FF] text-[#3D342E] shadow-sm active:scale-95 transition-all flex items-center justify-between cursor-pointer ${className}`}
        >
          <div className="flex items-center gap-2.5">
            <img
              src="/pwa-192x192.png"
              alt="PWA Icon"
              className="w-7 h-7 rounded-lg shadow-xs border border-white"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <p className="text-[12px] font-bold text-[#3D342E]">一鍵安裝至桌面 (PWA)</p>
              <p className="text-[10px] text-[#8D5B4C]/70">將氣球小貓圖示直接固定在手機/電腦桌面</p>
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-white border border-[#B5E2FF] text-[#3D342E] font-bold text-xs flex items-center gap-1 shadow-xs">
            <Download className="w-3.5 h-3.5 text-[#8D5B4C]" />
            <span>安裝</span>
          </div>
        </button>
      );
    }

    return (
      <button
        id="pwa-install-header-btn"
        type="button"
        onClick={install}
        className={`text-[10px] bg-gradient-to-r from-[#FFE5EC] to-[#E3EDF7] hover:from-[#FFD1D8] hover:to-[#D2E4F5] border border-[#FFB5B5] px-2.5 py-1.5 rounded-full text-[#8D5B4C] font-bold shadow-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${className}`}
        title="安裝為 PWA 桌面圖示"
      >
        <img
          src="/pwa-192x192.png"
          alt="Cat Icon"
          className="w-4 h-4 rounded-md"
          referrerPolicy="no-referrer"
        />
        <span>安裝到桌面</span>
      </button>
    );
  }

  // iOS Safari flow (beforeinstallprompt is not supported by WebKit)
  if (isIOS) {
    return (
      <>
        {variant === 'full' ? (
          <button
            id="pwa-install-ios-full-btn"
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className={`w-full py-3 px-4 rounded-2xl text-xs font-bold tracking-wide bg-gradient-to-r from-[#FFE5EC] to-[#E3EDF7] hover:from-[#FFD1D8] hover:to-[#D2E4F5] border-2 border-[#FFB5B5]/60 text-[#3D342E] shadow-sm active:scale-95 transition-all flex items-center justify-between cursor-pointer ${className}`}
          >
            <div className="flex items-center gap-2.5">
              <img
                src="/apple-touch-icon.png"
                alt="Apple Touch Icon"
                className="w-7 h-7 rounded-lg shadow-xs border border-white"
                referrerPolicy="no-referrer"
              />
              <div className="text-left">
                <p className="text-[12px] font-bold text-[#3D342E]">在 iPhone / iPad 加入主畫面</p>
                <p className="text-[10px] text-[#8D5B4C]/70">生成圖中同款氣球小貓桌面 App 圖示</p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white border border-[#FFB5B5] text-[#8D5B4C] font-bold text-xs flex items-center gap-1 shadow-xs">
              <Share className="w-3.5 h-3.5" />
              <span>教學</span>
            </div>
          </button>
        ) : (
          <button
            id="pwa-install-ios-header-btn"
            type="button"
            onClick={() => setShowIOSGuide(true)}
            className={`text-[10px] bg-gradient-to-r from-[#FFE5EC] to-[#E3EDF7] hover:from-[#FFD1D8] hover:to-[#D2E4F5] border border-[#FFB5B5] px-2.5 py-1.5 rounded-full text-[#8D5B4C] font-bold shadow-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${className}`}
            title="在 iPhone 加入桌面主畫面"
          >
            <img
              src="/apple-touch-icon.png"
              alt="Cat Icon"
              className="w-4 h-4 rounded-md"
              referrerPolicy="no-referrer"
            />
            <span>加入主畫面</span>
          </button>
        )}

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
            <div className="w-full max-w-sm rounded-[28px] bg-white p-6 shadow-2xl border-2 border-[#FFB5B5]/40 text-center">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFB5B5]/20 text-[#8D5B4C] flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#FFB5B5]" /> iOS 桌面圖示安裝
                </span>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 rounded-full text-[#8D5B4C]/60 hover:text-[#3D342E] hover:bg-black/5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Cat Preview Icon */}
              <div className="my-3 flex flex-col items-center">
                <div className="w-20 h-20 rounded-[22px] overflow-hidden shadow-md border-2 border-white">
                  <img
                    src="/apple-touch-icon.png"
                    alt="Desktop Icon Preview"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="mt-2 text-xs font-extrabold text-[#3D342E]">門診支持統計</p>
                <p className="text-[10px] text-[#8D5B4C]">同款氣球小貓桌面圖示</p>
              </div>

              {/* Instructions */}
              <div className="bg-[#FBF9F5] p-3.5 rounded-2xl border border-[#E3EDF7] text-left text-xs space-y-2.5 my-4">
                <div className="flex items-start gap-2 text-[#3D342E]">
                  <span className="w-5 h-5 rounded-full bg-[#FFB5B5] text-white flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">1</span>
                  <span>點擊 Safari 下方工具列中央的 <strong>「分享」按鈕 <Share className="inline w-3.5 h-3.5 mx-0.5 text-blue-500" /></strong></span>
                </div>
                <div className="flex items-start gap-2 text-[#3D342E]">
                  <span className="w-5 h-5 rounded-full bg-[#FFB5B5] text-white flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">2</span>
                  <span>在選單向下滾動，點選 <strong>「加入主畫面」 <PlusSquare className="inline w-3.5 h-3.5 mx-0.5 text-emerald-600" /></strong></span>
                </div>
                <div className="flex items-start gap-2 text-[#3D342E]">
                  <span className="w-5 h-5 rounded-full bg-[#FFB5B5] text-white flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">3</span>
                  <span>點擊右上角<strong>「新增」</strong>，即可在 iPhone 桌面上看到相同圖案的氣球貓咪 Icon！</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 rounded-xl bg-[#8D5B4C] text-white font-bold text-xs shadow-sm hover:bg-[#724638] transition-colors"
              >
                我知道了
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  // Fallback for desktop browsers when beforeinstallprompt has not triggered yet or already handled
  return (
    <>
      {variant === 'full' ? (
        <button
          id="pwa-guide-btn"
          type="button"
          onClick={() => setShowAndroidGuide(true)}
          className={`w-full py-3 px-4 rounded-2xl text-xs font-bold tracking-wide bg-[#F3F6FA] hover:bg-[#E3EDF7] border-2 border-[#B5E2FF] text-[#3D342E] shadow-sm active:scale-95 transition-all flex items-center justify-between cursor-pointer ${className}`}
        >
          <div className="flex items-center gap-2.5">
            <img
              src="/pwa-192x192.png"
              alt="PWA Icon"
              className="w-7 h-7 rounded-lg shadow-xs border border-white"
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <p className="text-[12px] font-bold text-[#3D342E]">PWA 桌面圖示安裝指引</p>
              <p className="text-[10px] text-[#8D5B4C]/70">將圖片同款氣球小貓安裝在瀏覽器或桌面</p>
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-white border border-[#B5E2FF] text-[#3D342E] font-bold text-xs flex items-center gap-1 shadow-xs">
            <Download className="w-3.5 h-3.5 text-[#8D5B4C]" />
            <span>查看</span>
          </div>
        </button>
      ) : (
        <button
          id="pwa-guide-header-btn"
          type="button"
          onClick={() => setShowAndroidGuide(true)}
          className={`text-[10px] bg-white hover:bg-[#FFB5B5]/15 border border-[#FFB5B5]/50 px-2.5 py-1.5 rounded-full text-[#8D5B4C] font-bold shadow-xs flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${className}`}
          title="PWA 桌面圖示指引"
        >
          <img
            src="/pwa-192x192.png"
            alt="Cat Icon"
            className="w-4 h-4 rounded-md"
            referrerPolicy="no-referrer"
          />
          <span>PWA 桌面圖示</span>
        </button>
      )}

      {showAndroidGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="w-full max-w-sm rounded-[28px] bg-white p-6 shadow-2xl border-2 border-[#B5E2FF] text-center">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#B5E2FF]/30 text-[#8D5B4C] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#B5E2FF]" /> PWA 桌面圖示安裝指引
              </span>
              <button
                type="button"
                onClick={() => setShowAndroidGuide(false)}
                className="p-1 rounded-full text-[#8D5B4C]/60 hover:text-[#3D342E] hover:bg-black/5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cat Preview Icon */}
            <div className="my-3 flex flex-col items-center">
              <div className="w-20 h-20 rounded-[22px] overflow-hidden shadow-md border-2 border-white">
                <img
                  src="/pwa-512x512.png"
                  alt="Desktop Icon Preview"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="mt-2 text-xs font-extrabold text-[#3D342E]">每週門診心理支持數量統計系統</p>
              <p className="text-[10px] text-[#8D5B4C]">圖中同款氣球小貓 PWA 桌面 Icon</p>
            </div>

            {/* Guides */}
            <div className="bg-[#FBF9F5] p-3.5 rounded-2xl border border-[#E3EDF7] text-left text-xs space-y-2 my-4">
              <p className="text-[#3D342E] font-bold">✨ 如何在各裝置安裝：</p>
              <p className="text-[#3D342E]">
                • <strong>Chrome / Edge 電腦版</strong>：點擊網址列右側的<strong>「安裝圖示 ⊕」</strong>，即可將本 App 獨立安裝在電腦桌面與工作列。
              </p>
              <p className="text-[#3D342E]">
                • <strong>Android 手機</strong>：點擊 Chrome 右上角選單 <strong>⋮</strong>，選擇<strong>「安裝應用程式」</strong>或<strong>「新增至主畫面」</strong>。
              </p>
              <p className="text-[#3D342E]">
                • <strong>iPhone / iPad</strong>：點擊 Safari 下方分享按鈕，選擇<strong>「加入主畫面」</strong>。
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowAndroidGuide(false)}
              className="w-full py-2.5 rounded-xl bg-[#8D5B4C] text-white font-bold text-xs shadow-sm hover:bg-[#724638] transition-colors"
            >
              我知道了
            </button>
          </div>
        </div>
      )}
    </>
  );
};
