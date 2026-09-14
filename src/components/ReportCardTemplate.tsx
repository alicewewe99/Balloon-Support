import React from 'react';
import { CatDesktopIcon } from './CatDesktopIcon';

interface ReportCardTemplateProps {
  cardRef: React.RefObject<HTMLDivElement | null>;
  total: number;
  periodText: string;
}

export function ReportCardTemplate({ cardRef, total, periodText }: ReportCardTemplateProps) {
  return (
    <div
      ref={cardRef}
      id="share-card"
      className="w-[460px] bg-[#F3F6FA] p-8 relative overflow-hidden text-[#3D342E]"
      style={{
        fontFamily: "'Noto Sans TC', -apple-system, sans-serif",
      }}
    >
      {/* Gentle bubble background decor */}
      <div className="absolute -right-24 -top-24 w-60 h-60 rounded-full bg-[#FFB5B5]/25 blur-3xl pointer-events-none" />
      <div className="absolute -left-24 -bottom-24 w-60 h-60 rounded-full bg-[#B5E2FF]/25 blur-3xl pointer-events-none" />
      <div className="absolute right-12 bottom-16 w-32 h-32 rounded-full bg-[#FFECA3]/20 blur-2xl pointer-events-none" />

      {/* Dual Frame Border representing cloud bubble style */}
      <div className="border-2 border-[#B5E2FF] p-2.5 rounded-[36px] bg-[#F3F6FA]/90">
        <div className="border border-[#E3EDF7] p-7 rounded-[28px] bg-white relative z-10 shadow-lg">
          {/* Card Header */}
          <div className="flex justify-between items-center pb-4 border-b-2 border-dashed border-[#E3EDF7] mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl overflow-hidden shadow-sm border border-[#E3EDF7]">
                <CatDesktopIcon size={40} />
              </div>
              <div>
                <h4
                  className="text-xs font-black tracking-wider text-[#3D342E]"
                  style={{ fontFamily: "'Fredoka', 'Noto Sans TC', sans-serif" }}
                >
                  BALLOON COZY
                </h4>
                <p className="text-[9px] text-[#8D5B4C] tracking-widest font-semibold uppercase">
                  每週門診心理支持
                </p>
              </div>
            </div>
            <span
              id="card-date-badge"
              className="text-[10px] font-bold bg-[#F3F6FA] border border-[#B5E2FF]/60 px-3 py-1 rounded-full text-[#8D5B4C] shadow-sm flex items-center gap-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFB5B5]" />
              {periodText}
            </span>
          </div>

          {/* Main Report display inside Card */}
          <div className="text-center my-2 flex flex-col items-center">
            {/* Cute Cat Mascot Illustration Badge */}
            <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-md border-2 border-[#E3EDF7] my-1">
              <CatDesktopIcon size={96} />
            </div>

            <p className="text-[9px] text-[#8D5B4C] tracking-widest font-extrabold uppercase mt-2 mb-1">
              🎈 Weekly Psychological Support 🎈
            </p>
            <h3 className="text-lg font-black text-[#3D342E] tracking-wide">
              本週支持心理數量
            </h3>

            {/* Balloon line splitter */}
            <div className="flex items-center gap-2 my-3">
              <span className="text-xs text-[#B5E2FF]">🎈</span>
              <span className="w-14 h-[1.5px] bg-[#E3EDF7]" />
              <span className="text-xs text-[#FFB5B5]">💖</span>
              <span className="w-14 h-[1.5px] bg-[#E3EDF7]" />
              <span className="text-xs text-[#B5E2FF]">🎈</span>
            </div>

            {/* Big Number */}
            <div className="flex items-baseline justify-center gap-1.5 my-6">
              <span className="text-sm text-[#8D5B4C] font-bold mr-2">共</span>
              <span
                id="card-total-count"
                className="text-8xl font-black tracking-tight"
                style={{
                  fontFamily: "'Fredoka', 'Noto Sans TC', sans-serif",
                  color: '#FFB5B5',
                  textShadow: '0 4px 16px rgba(255,181,181,0.25)',
                }}
              >
                {total}
              </span>
              <span className="text-xl text-[#3D342E] font-black ml-2">位</span>
            </div>

            <p className="text-[11px] text-[#8D5B4C] bg-[#F3F6FA] px-4 py-1.5 rounded-full border border-[#E3EDF7] font-medium">
              感謝每位醫護與心理師的溫暖守護 🌿
            </p>
          </div>

          {/* Bottom Branding tag */}
          <div className="text-center mt-6 pt-4 border-t-2 border-dashed border-[#E3EDF7]">
            <div className="flex justify-center items-center gap-2">
              <span className="text-xs">🎈</span>
              <span className="w-8 h-[1px] bg-[#B5E2FF]/60" />
              <span
                className="text-[9px] text-[#8D5B4C] font-black tracking-widest uppercase"
                style={{ fontFamily: "'Fredoka', 'Noto Sans TC', sans-serif" }}
              >
                Soul Wellness Center
              </span>
              <span className="w-8 h-[1px] bg-[#B5E2FF]/60" />
              <span className="text-xs">🐿️</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
