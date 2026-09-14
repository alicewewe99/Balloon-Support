import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';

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
      className="fixed inset-0 z-50 bg-[#3D342E]/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[2rem] max-w-xs w-full p-6 border-2 border-[#E3EDF7] text-center shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center pb-2 mb-3 border-b border-[#E3EDF7]">
          <span className="text-xs font-bold text-[#3D342E] flex items-center gap-1">
            ✏️ 直接輸入人數
          </span>
          <button
            onClick={onClose}
            className="w-6 h-6 rounded-full bg-[#F3F6FA] text-[#8D5B4C] hover:text-[#3D342E] flex items-center justify-center"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          <div>
            <label className="text-[11px] text-[#8D5B4C] font-semibold block mb-1.5">
              請輸入本週支持心理的總人數：
            </label>
            <input
              type="number"
              min="0"
              autoFocus
              value={val}
              onChange={(e) => setVal(e.target.value)}
              className="w-full text-center text-3xl font-black text-[#8D5B4C] py-2 px-3 bg-[#F3F6FA] border-2 border-[#B5E2FF] rounded-2xl focus:outline-none focus:border-[#FFB5B5]"
              style={{ fontFamily: "'Fredoka', 'Noto Sans TC', sans-serif" }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-3 rounded-xl bg-[#F3F6FA] text-[#8D5B4C] text-xs font-bold hover:bg-[#E3EDF7]"
            >
              取消
            </button>
            <button
              type="submit"
              className="py-2.5 px-3 rounded-xl bg-[#FFB5B5] text-white text-xs font-bold hover:bg-opacity-90 flex items-center justify-center gap-1 shadow-sm"
            >
              <Check className="w-3.5 h-3.5" /> 確認設定
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
