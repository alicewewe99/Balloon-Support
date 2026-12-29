import { useState } from 'react';
import { X, Download, Copy, Check, BookOpen } from 'lucide-react';
import { dataUrlToBlob, downloadBlob } from '../utils/download';

interface ShareCardModalProps {
  isOpen: boolean;
  isLoading: boolean;
  imageUrl: string;
  imageBlob?: Blob | null;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function ShareCardModal({
  isOpen,
  isLoading,
  imageUrl,
  imageBlob,
  onClose,
  onToast,
}: ShareCardModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const getPngBlob = (): Blob | null => {
    if (imageBlob) return imageBlob;
    if (!imageUrl) return null;
    try {
      return dataUrlToBlob(imageUrl);
    } catch {
      return null;
    }
  };

  const handleDownload = () => {
    const blob = getPngBlob();
    if (!blob) {
      onToast('尚未產生圖片，請再試一次');
      return;
    }
    const today = new Date();
    const dateStamp = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    downloadBlob(blob, `門診心理支持統計_${dateStamp}.png`);
    onToast('圖片已開始下載');
  };

  const handleCopyImage = async () => {
    const blob = getPngBlob();
    if (!blob) {
      onToast('尚未產生圖片，請再試一次');
      return;
    }
    try {
      if (navigator.clipboard && typeof window.ClipboardItem !== 'undefined') {
        await navigator.clipboard.write([
          new window.ClipboardItem({ 'image/png': blob }),
        ]);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
        onToast('圖片已複製到剪貼簿，可直接貼上分享');
      } else {
        handleDownload();
        onToast('此裝置不支援複製圖片，已為您下載 PNG');
      }
    } catch {
      handleDownload();
      onToast('無法直接複製圖片，已為您改為下載 PNG');
    }
  };

  return (
    <div
      id="share-modal"
      className="fixed inset-0 z-50 bg-[#2B211C]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="gouache-card rounded-3xl max-w-sm w-full p-5 border-2 border-[#D59233]/60 text-center overflow-hidden flex flex-col max-h-[90vh] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-[#DFCFB7] mb-3">
          <span className="text-sm font-bold text-[#2B211C] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#B83B2B]" /> 水粉童話統計分享卡
          </span>
          <button
            id="close-modal-btn"
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] rounded-xl bg-[#EFE5D3] text-[#6A5144] hover:text-[#2B211C] hover:bg-[#DFCFB7]/70 flex items-center justify-center transition-colors cursor-pointer"
            title="關閉"
            aria-label="關閉"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div id="modal-loading" className="py-14 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-3 border-[#B83B2B] border-t-transparent rounded-full animate-spin" />
            <p className="text-xs text-[#6A5144] font-medium">
              正在為您繪製水粉童話統計卡...
            </p>
          </div>
        )}

        {/* Image Content */}
        {!isLoading && imageUrl && (
          <div id="modal-image-container" className="overflow-y-auto no-scrollbar flex-1 flex flex-col items-center">
            <p className="text-xs text-[#6A5144] mb-3 font-medium">
              長按下方繪本卡片即可儲存，或使用按鈕一鍵下載
            </p>

            <div className="w-full max-w-[280px] bg-[#F6EFE2] rounded-2xl overflow-hidden shadow-md border border-[#DFCFB7] my-1">
              <img
                id="rendered-share-image"
                src={imageUrl}
                alt="每週門診心理支持統計分享卡"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain block"
              />
            </div>

            {/* Quick action buttons */}
            <div className="grid grid-cols-2 gap-2.5 w-full mt-4">
              <button
                type="button"
                onClick={handleDownload}
                className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#EFE5D3] border border-[#D59233]/60 text-[#2B211C] hover:bg-[#E7D8BE] active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#B83B2B]" />
                下載卡片 PNG
              </button>
              <button
                type="button"
                onClick={handleCopyImage}
                className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#B83B2B]/10 border border-[#B83B2B]/35 text-[#B83B2B] hover:bg-[#B83B2B]/15 active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#4E6E52]" /> : <Copy className="w-3.5 h-3.5 text-[#B83B2B]" />}
                {copied ? '已複製' : '複製圖片'}
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-[#DFCFB7]">
          <button
            id="modal-return-btn"
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] py-2.5 bg-[#B83B2B] text-white rounded-xl text-xs font-bold hover:bg-[#9E3122] transition-colors shadow-sm cursor-pointer"
          >
            返回統計頁
          </button>
        </div>
      </div>
    </div>
  );
}
