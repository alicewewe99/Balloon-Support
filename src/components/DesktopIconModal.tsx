import { useState } from 'react';
import {
  X,
  Download,
  Smartphone,
  Monitor,
  Sparkles,
  Share2,
} from 'lucide-react';
import pandaLedgerIconImg from '../assets/images/panda_ledger_icon_gouache_1796998070212.jpg';
import { canvasToPngBlob, downloadBlob, downloadUrlAsBlob } from '../utils/download';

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
  const [imgFailed, setImgFailed] = useState(false);

  if (!isOpen) return null;

  const renderIconBlob = (size: number): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = async () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Could not initialize canvas context'));
            return;
          }
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, size, size);
          const blob = await canvasToPngBlob(canvas);
          resolve(blob);
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = (err) => reject(err);
      img.src = pandaLedgerIconImg;
    });
  };

  // Download pre-rendered high-res PNGs or render exact size from bundled icon image
  const handleDownloadPNG = async (size: number) => {
    if (downloadingSize !== null) return;
    setDownloadingSize(size);
    const filename = `每週門診心理支持_貓熊登記書籍桌面圖示_${size}x${size}.png`;

    try {
      if (size === 512 || size === 192) {
        const fileUrl = size === 512 ? '/pwa-512x512.png' : '/pwa-192x192.png';
        try {
          await downloadUrlAsBlob(fileUrl, filename);
          onToast(`已成功下載 ${size}x${size} 貓熊登記書籍桌面圖示`);
          return;
        } catch {
          // Fall through to canvas rendering from bundled asset
        }
      }

      const blob = await renderIconBlob(size);
      downloadBlob(blob, filename);
      onToast(`已成功下載 ${size}x${size} 貓熊登記書籍桌面圖示`);
    } catch (err) {
      console.error('Icon PNG download error:', err);
      onToast('PNG 下載失敗，請再試一次');
    } finally {
      setDownloadingSize(null);
    }
  };

  const handleDownloadSVG = async () => {
    const filename = '每週門診心理支持_貓熊登記書籍桌面圖示.svg';
    try {
      await downloadUrlAsBlob('/panda-icon.svg', filename);
      onToast('已成功下載 SVG 向量圖示檔');
    } catch (err) {
      console.error('Icon SVG download error:', err);
      onToast('SVG 下載失敗，請再試一次');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2B211C]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="gouache-card rounded-3xl max-w-md w-full p-6 border-2 border-[#D59233]/60 text-center overflow-hidden flex flex-col max-h-[92vh] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-[#DFCFB7] mb-4">
          <div className="text-left">
            <h3 className="text-sm font-bold text-[#2B211C]">
              貓熊登記書籍 · 桌面圖示專區
            </h3>
            <p className="text-[11px] text-[#6A5144] font-medium">
              民俗圖案水粉童話 PWA Icon · 支援 PNG 與 SVG
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] rounded-xl bg-[#EFE5D3] text-[#6A5144] hover:text-[#2B211C] hover:bg-[#DFCFB7]/70 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="關閉"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-[#EFE5D3] p-1 rounded-xl mb-4 border border-[#DFCFB7]">
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`flex-1 min-h-[40px] py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'preview'
                ? 'bg-[#FFFDF7] text-[#B83B2B] shadow-xs'
                : 'text-[#6A5144] hover:text-[#2B211C]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> 圖示預覽與下載
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('install')}
            className={`flex-1 min-h-[40px] py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'install'
                ? 'bg-[#FFFDF7] text-[#B83B2B] shadow-xs'
                : 'text-[#6A5144] hover:text-[#2B211C]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> 加到手機/電腦桌面
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 overflow-y-auto no-scrollbar flex-1 space-y-4">
          {activeTab === 'preview' ? (
            <>
              {/* Realistic App Icon Display */}
              <div className="p-6 bg-[#F6EFE2] rounded-2xl border border-[#DFCFB7] flex flex-col items-center">
                <div className="relative group">
                  <div className="w-36 h-36 rounded-[28px] overflow-hidden shadow-xl border-2 border-[#FFFDF7] ring-2 ring-[#D59233]/50 group-hover:scale-105 transition-transform duration-300 bg-[#FFFDF7]">
                    {!imgFailed ? (
                      <img
                        src={pandaLedgerIconImg}
                        alt="可愛卡通貓熊拿住書籍登記資料桌面圖示"
                        draggable={true}
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover"
                        style={{
                          WebkitTouchCallout: 'default',
                          WebkitUserSelect: 'auto',
                          userSelect: 'auto',
                        }}
                      />
                    ) : (
                      <img
                        src="/panda-icon.svg"
                        alt="可愛卡通貓熊拿住書籍登記資料桌面圖示"
                        draggable={true}
                        className="w-full h-full object-cover"
                        style={{
                          WebkitTouchCallout: 'default',
                          WebkitUserSelect: 'auto',
                          userSelect: 'auto',
                        }}
                      />
                    )}
                  </div>
                </div>

                <h4 className="mt-3 text-xs font-bold text-[#2B211C]">
                  心理支持統計 App · 512 × 512 px
                </h4>
                <p className="text-[11px] text-[#6A5144] mt-0.5 font-medium">
                  可愛卡通貓熊捧著書籍與帳冊，認真登記每份心靈資料
                </p>

                {/* Simulated Dock / Home screen preview */}
                <div className="mt-4 pt-3 border-t border-[#DFCFB7] w-full flex items-center justify-center gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm border border-[#DFCFB7] bg-[#FFFDF7]">
                      <img
                        src="/pwa-192x192.png"
                        alt="主畫面圖示預覽"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-[10px] text-[#6A5144] mt-1 font-medium">
                      主畫面
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-7 h-7 rounded-lg overflow-hidden shadow-xs border border-[#DFCFB7] bg-[#FFFDF7]">
                      <img
                        src="/favicon.svg"
                        alt="分頁圖示預覽"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-[10px] text-[#6A5144] mt-1 font-medium">
                      分頁圖示
                    </span>
                  </div>
                </div>
              </div>

              {/* Download Buttons in Multiple Formats */}
              <div className="space-y-2.5 text-left">
                <p className="text-xs font-bold text-[#2B211C] flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5 text-[#B83B2B]" /> 下載桌面圖示檔案
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleDownloadPNG(512)}
                    disabled={downloadingSize !== null}
                    className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#B83B2B] text-white hover:bg-[#9E3122] active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#F3D99B]" />
                    {downloadingSize === 512 ? '準備中...' : '512x512 高清 PNG'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadPNG(256)}
                    disabled={downloadingSize !== null}
                    className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#EFE5D3] border border-[#D59233]/60 text-[#2B211C] hover:bg-[#E7D8BE] active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#B83B2B]" />
                    {downloadingSize === 256 ? '準備中...' : '256x256 標準 PNG'}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadPNG(128)}
                    disabled={downloadingSize !== null}
                    className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#F6EFE2] border border-[#DFCFB7] text-[#2B211C] hover:bg-[#EFE5D3] active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#6A5144]" />
                    {downloadingSize === 128 ? '準備中...' : '128x128 圖示 PNG'}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadSVG}
                    className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#B83B2B]/10 border border-[#B83B2B]/35 text-[#B83B2B] hover:bg-[#B83B2B]/15 active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#B83B2B]" />
                    SVG 向量無損檔
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Install Guides */
            <div className="space-y-3 text-left">
              <div className="p-3.5 bg-[#F6EFE2] rounded-2xl border border-[#DFCFB7]">
                <h5 className="text-xs font-bold text-[#2B211C] flex items-center gap-1.5 mb-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#B83B2B]" /> iPhone / iPad (Safari)
                </h5>
                <ol className="text-[11px] text-[#6A5144] space-y-1 list-decimal list-inside font-medium">
                  <li>
                    點擊瀏覽器底部的 <Share2 className="w-3 h-3 inline text-[#B83B2B]" />{' '}
                    <b>「分享」</b> 按鈕
                  </li>
                  <li>
                    向下滾動並點選 <b>「加入主畫面」</b>
                  </li>
                  <li>點擊右上角「新增」，桌面即會出現貓熊登記書籍圖示</li>
                </ol>
              </div>

              <div className="p-3.5 bg-[#F6EFE2] rounded-2xl border border-[#DFCFB7]">
                <h5 className="text-xs font-bold text-[#2B211C] flex items-center gap-1.5 mb-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#4E6E52]" /> Android (Chrome)
                </h5>
                <ol className="text-[11px] text-[#6A5144] space-y-1 list-decimal list-inside font-medium">
                  <li>點擊右上角「三個點選單」圖示</li>
                  <li>
                    選擇 <b>「安裝應用程式」</b> 或 <b>「加到主畫面」</b>
                  </li>
                  <li>確認後即自動在桌面生成貓熊登記書籍應用程式圖示</li>
                </ol>
              </div>

              <div className="p-3.5 bg-[#F6EFE2] rounded-2xl border border-[#DFCFB7]">
                <h5 className="text-xs font-bold text-[#2B211C] flex items-center gap-1.5 mb-1.5">
                  <Monitor className="w-3.5 h-3.5 text-[#D59233]" /> Windows / Mac 電腦 (Chrome / Edge)
                </h5>
                <ol className="text-[11px] text-[#6A5144] space-y-1 list-decimal list-inside font-medium">
                  <li>
                    點選網址列最右側出現的 <b>「安裝」圖示</b>（或選單中的「安裝 心理支持統計」）
                  </li>
                  <li>即可在電腦桌面或 Dock 建立專屬貓熊登記書籍捷徑</li>
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-[#DFCFB7]">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] py-2.5 bg-[#EFE5D3] hover:bg-[#DFCFB7]/80 text-[#2B211C] rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            關閉視窗
          </button>
        </div>
      </div>
    </div>
  );
}
