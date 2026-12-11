import React, { useState, useEffect } from 'react';
import { X, Check, PenLine } from 'lucide-react';

interface DirectEditModalProps {
  isOpen: boolean;
  currentValue: number;
  onClose: () => void;
  onConfirm: (val: number) => void;
}

export function DirectEditModal({
  isOpen,
  currentValue,
  onClose,
  onConfirm,
}: DirectEditModalProps) {
  const [val, setVal] = useState(currentValue.toString());

  useEffect(() => {
    if (isOpen) {
      setVal(currentValue.toString());
    }
  }, [isOpen, currentValue]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(val, 10);
    if (!isNaN(num) && num >= 0) {
      onConfirm(num);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2B211C]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="gouache-card rounded-3xl max-w-xs w-full p-6 border-2 border-[#D59233]/60 text-center shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center pb-3 mb-3 border-b border-[#DFCFB7]">
          <span className="text-sm font-bold text-[#2B211C] flex items-center gap-1.5">
            <PenLine className="w-4 h-4 text-[#B83B2B]" /> 直接輸入人數
          </span>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] rounded-xl bg-[#EFE5D3] text-[#6A5144] hover:text-[#2B211C] flex items-center justify-center cursor-pointer"
            aria-label="關閉"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          <div>
            <label
              htmlFor="direct-edit-number"
              className="text-xs text-[#6A5144] font-medium block mb-2"
            >
              請輸入本週支持心理的總人數：
            </label>
            <input
              id="direct-edit-number"
              type="number"
              min="0"
              autoFocus
              value={val}
              onChange={(e) => setVal(e.target.value)}
              className="w-full text-center text-3xl font-extrabold text-[#B83B2B] tabular-nums py-2.5 px-3 bg-[#F6EFE2] border-2 border-[#D59233]/70 rounded-xl focus:outline-none focus:border-[#B83B2B]"
              style={{ fontFamily: "'Fraunces', 'Noto Sans TC', serif" }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 mt-1">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#EFE5D3] text-[#6A5144] text-xs font-bold hover:bg-[#DFCFB7]/70 cursor-pointer"
            >
              取消
            </button>
            <button
              type="submit"
              className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#B83B2B] text-white text-xs font-bold hover:bg-[#9E3122] flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" /> 確認設定
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
