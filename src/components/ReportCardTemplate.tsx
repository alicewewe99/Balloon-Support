import React from 'react';
import pandaGouacheImg from '../assets/images/panda_reading_gouache_1796997469867.jpg';
import chipmunkWandImg from '../assets/images/chipmunk_wand_gouache_1796997792773.jpg';
const CANDY_HOUSE_CAT_IMG =
  '/assets/aistudio/B3B2302C-F67A-48F7-8929-1A96C7410E02_87f781d0.png';
import { FolkCornerFloral, FolkDivider } from './FolkFloralDecor';

interface ReportCardTemplateProps {
  cardRef: React.RefObject<HTMLDivElement | null>;
  total: number;
  periodText: string;
  mascot?: 'panda' | 'cat' | 'chipmunk';
}

export function ReportCardTemplate({
  cardRef,
  total,
  periodText,
  mascot = 'panda',
}: ReportCardTemplateProps) {
  return (
    <div
      ref={cardRef}
      id="share-card"
      className="w-[460px] bg-[#F6EFE2] p-7 relative overflow-hidden text-[#2B211C]"
      style={{
        fontFamily: "'Noto Sans TC', -apple-system, sans-serif",
      }}
    >
      {/* Outer Folk Pattern Frame */}
      <div className="border-2 border-[#D59233]/75 p-2 rounded-[28px] bg-[#EFE5D3]/60 relative">
        <div className="border border-[#B83B2B]/35 p-7 rounded-[22px] bg-[#FFFDF7] relative z-10 shadow-md overflow-hidden">
          {/* Decorative Corner Florals */}
          <FolkCornerFloral className="w-16 h-16 absolute top-1 left-1 opacity-85" />
          <FolkCornerFloral className="w-16 h-16 absolute top-1 right-1 opacity-85" flip />

          {/* Card Header */}
          <div className="flex justify-between items-center pb-4 border-b border-dashed border-[#DFCFB7] mb-5 relative z-10">
            <div>
              <h4
                className="text-sm font-bold tracking-wide text-[#B83B2B]"
                style={{ fontFamily: "'Fraunces', 'Noto Sans TC', serif" }}
              >
                Folk Tale Studio
              </h4>
              <p className="text-[11px] text-[#6A5144] font-medium">
                每週門診心理支持統計
              </p>
            </div>
            <span
              id="card-date-badge"
              className="text-[11px] font-bold text-[#6A5144] tracking-wide"
            >
              {periodText}
            </span>
          </div>

          {/* Main Report display inside Card */}
          <div className="text-center my-2 flex flex-col items-center relative z-10">
            {/* Mascot Artwork */}
            <div className="w-32 h-32 rounded-[20px] p-1 bg-[#FFFDF7] border-2 border-[#D59233]/70 shadow-sm my-1 overflow-hidden">
              <img
                src={
                  mascot === 'chipmunk'
                    ? chipmunkWandImg
                    : mascot === 'cat'
                      ? CANDY_HOUSE_CAT_IMG
                      : pandaGouacheImg
                }
                alt={
                  mascot === 'chipmunk'
                    ? '拿著仙女棒的花栗鼠'
                    : mascot === 'cat'
                      ? '糖果屋貓咪'
                      : '戴著眼鏡看書的貓熊'
                }
                className="w-full h-full object-cover object-center rounded-[14px]"
              />
            </div>

            <p className="text-[11px] text-[#4E6E52] tracking-wider font-bold mt-3 mb-1">
              民俗圖案水粉童話 · Weekly Psychological Support
            </p>
            <h3 className="text-lg font-bold text-[#2B211C] tracking-wide">
              本週門診心理支持數量
            </h3>

            <FolkDivider className="w-full my-3" />

            {/* Big Number */}
            <div className="flex items-baseline justify-center gap-2 my-4">
              <span className="text-sm text-[#6A5144] font-bold">共</span>
              <span
                id="card-total-count"
                className="text-8xl font-extrabold tracking-tight tabular-nums"
                style={{
                  fontFamily: "'Fraunces', 'Noto Sans TC', serif",
                  color: '#B83B2B',
                }}
              >
                {total}
              </span>
              <span className="text-xl text-[#2B211C] font-bold">位</span>
            </div>

            <p className="text-xs text-[#6A5144] font-medium mt-1">
              在故事與傾聽之間，溫柔守護每一顆心靈
            </p>
          </div>

          {/* Bottom Branding tag */}
          <div className="text-center mt-6 pt-4 border-t border-dashed border-[#DFCFB7] relative z-10">
            <span
              className="text-[10px] text-[#6A5144] font-semibold tracking-widest uppercase"
              style={{ fontFamily: "'Fraunces', 'Noto Sans TC', serif" }}
            >
              Soul Wellness Center · Gouache Chronicle
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
