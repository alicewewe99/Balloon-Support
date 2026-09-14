import { useState } from 'react';
import { X, Download, Copy, Check, Sparkles } from 'lucide-react';

interface ShareCardModalProps {
  isOpen: boolean;
  isLoading: boolean;
  imageUrl: string;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function ShareCardModal({
  isOpen,
  isLoading,
  imageUrl,
  onClose,
  onToast,
}: ShareCardModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    if (!imageUrl) return;
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = `門診心理支持統計_${new Date().toISOString().slice(0, 10)}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    onToast('🎈 圖片已開始下載！');
  };

  const handleCopyImage = async () => {
    if (!imageUrl) return;
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob }),
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        onToast('✨ 圖片已複製到剪貼簿！可直接貼在 LINE 或筆記中！');
      } else {
        handleDownload();
      }
    } catch {
      handleDownload();
    }
  };

  return (
    <div
      id="share-modal"
      className="fixed inset-0 z-50 bg-[#3D342E]/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[2.5rem] max-w-sm w-full p-5 border-2 border-[#E3EDF7] text-center overflow-hidden flex flex-col max-h-[90vh] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-3 border-b border-[#E3EDF7] mb-3">
          <span className="text-xs font-bold text-[#3D342E] flex items-center gap-1.5">
            <span>🎈</span> 繽紛氣球小花栗鼠統計卡
          </span>
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#F3F6FA] text-[#8D5B4C] hover:text-[#3D342E] hover:bg-[#E3EDF7] flex items-center justify-center transition-colors"
            title="關閉"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div id="modal-loading" className="py-14 flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-3 border-[#FFB5B5] border-t-transparent rounded-full animate-spin" />
            <p className="text-xs text-[#8D5B4C] font-semibold flex items-center gap-1.5">
              <span>🐿️</span> 花栗鼠正在努力給統計氣球充氣...
            </p>
          </div>
        )}

        {/* Image Content */}
        {!isLoading && imageUrl && (
          <div id="modal-image-container" className="overflow-y-auto no-scrollbar flex-1 flex flex-col items-center">
            <p
              className="text-[10px] text-white px-4 py-1.5 rounded-full mb-3 font-bold shadow-sm flex items-center gap-1"
              style={{ backgroundColor: '#FFB5B5' }}
            >
              <Sparkles className="w-3 h-3 animate-pulse" />
              【長按下方卡片】即可儲存，或直接一鍵下載！
            </p>

            <div className="w-full max-w-[280px] bg-[#F3F6FA] rounded-3xl overflow-hidden shadow-lg border border-[#E3EDF7] my-1">
              <img
                id="rendered-share-image"
                src={imageUrl}
                alt="每週門診心理支持統計分享卡"
                className="w-full h-auto object-contain block"
              />
            </div>

            {/* Quick action buttons for mobile & desktop */}
            <div className="grid grid-cols-2 gap-2.5 w-full mt-4">
              <button
                onClick={handleDownload}
                className="py-2.5 px-3 rounded-xl bg-[#F3F6FA] border border-[#B5E2FF] text-[#3D342E] hover:bg-[#E3EDF7] active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Download className="w-3.5 h-3.5 text-[#8D5B4C]" />
                下載卡片 PNG
              </button>
              <button
                onClick={handleCopyImage}
                className="py-2.5 px-3 rounded-xl bg-[#FFB5B5]/20 border border-[#FFB5B5]/50 text-[#8D5B4C] hover:bg-[#FFB5B5]/30 active:scale-95 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#8D5B4C]" />}
                {copied ? '已複製！' : '複製圖片'}
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-3 pt-3 border-t border-[#E3EDF7]">
          <button
            id="modal-return-btn"
            onClick={onClose}
            className="w-full py-2.5 bg-[#8D5B4C] text-white rounded-2xl text-xs font-bold hover:bg-opacity-90 transition-colors shadow-sm"
          >
            返回修改數據
          </button>
        </div>
      </div>
    </div>
  );
}
