import { useState } from 'react';
import chipmunkWandImg from '../assets/images/chipmunk_wand_gouache_1796997792773.jpg';

interface ChipmunkVectorProps {
  onClick?: () => void;
  isJumping?: boolean;
  className?: string;
  size?: number;
}

export function ChipmunkVector({
  onClick,
  isJumping,
  className = '',
  size = 200,
}: ChipmunkVectorProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      id="chipmunk-avatar"
      type="button"
      onClick={onClick}
      style={{ width: size, height: size }}
      className={`group relative cursor-pointer select-none rounded-[24px] p-1.5 bg-[#FFFDF7] border-2 border-[#D59233]/70 shadow-md transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B2B] ${
        isJumping ? 'active-jump' : ''
      } ${className}`}
      title="點一點拿著仙女棒的小花栗鼠，獲得溫柔星光鼓勵"
      aria-label="點一點拿著仙女棒的小花栗鼠"
    >
      <div className="w-full h-full rounded-[18px] overflow-hidden border border-[#B83B2B]/35 bg-[#F6EFE2] relative">
        {!imgFailed ? (
          <img
            src={chipmunkWandImg}
            alt="拿著星星仙女棒的民俗水粉畫可愛花栗鼠"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          /* Fallback Folk Gouache SVG Cute Chipmunk Holding a Fairy Wand */
          <svg
            viewBox="0 0 240 240"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="240" height="240" fill="#F6EFE2" />
            {/* Decorative Folk Florals */}
            <circle cx="32" cy="34" r="10" fill="#B83B2B" opacity="0.85" />
            <circle cx="208" cy="34" r="10" fill="#D59233" opacity="0.85" />
            <circle cx="32" cy="206" r="10" fill="#4E6E52" opacity="0.85" />
            <circle cx="208" cy="206" r="10" fill="#B83B2B" opacity="0.85" />

            {/* Fluffy Striped Tail */}
            <path
              d="M156 178 C196 164 202 104 176 86 C160 76 146 92 152 114 C156 132 146 154 156 178 Z"
              fill="#8D5B4C"
              stroke="#2B211C"
              strokeWidth="2.5"
            />
            <path
              d="M164 166 C184 154 186 116 170 102"
              stroke="#EFE5D3"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Fairy Wand & Star */}
            <line
              x1="78"
              y1="146"
              x2="48"
              y2="76"
              stroke="#6A5144"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <polygon
              points="46,50 53,66 70,66 56,77 61,94 46,84 31,94 36,77 22,66 39,66"
              fill="#D59233"
              stroke="#B83B2B"
              strokeWidth="2"
            />
            <circle cx="80" cy="48" r="3" fill="#D59233" />
            <circle cx="94" cy="60" r="2.2" fill="#B83B2B" />
            <circle cx="32" cy="108" r="2.5" fill="#D59233" />

            {/* Body & Folk Vest */}
            <ellipse cx="122" cy="158" rx="34" ry="32" fill="#9C6644" stroke="#2B211C" strokeWidth="2.5" />
            <path d="M96 140 C96 184 148 184 148 140 Z" fill="#B83B2B" />
            <ellipse cx="122" cy="160" rx="14" ry="20" fill="#FFFDF7" />

            {/* Head & Fluffy Cheeks */}
            <circle cx="122" cy="102" r="32" fill="#9C6644" stroke="#2B211C" strokeWidth="2.5" />
            <ellipse cx="101" cy="112" rx="14" ry="11" fill="#EFE5D3" />
            <ellipse cx="143" cy="112" rx="14" ry="11" fill="#EFE5D3" />
            <circle cx="95" cy="114" r="6" fill="#D6604D" opacity="0.65" />
            <circle cx="149" cy="114" r="6" fill="#D6604D" opacity="0.65" />

            {/* Ears */}
            <ellipse cx="100" cy="74" rx="8" ry="13" transform="rotate(-15 100 74)" fill="#9C6644" stroke="#2B211C" strokeWidth="2" />
            <ellipse cx="144" cy="74" rx="8" ry="13" transform="rotate(15 144 74)" fill="#9C6644" stroke="#2B211C" strokeWidth="2" />

            {/* Eyes & Smile */}
            <circle cx="108" cy="96" r="4.5" fill="#2B211C" />
            <circle cx="106.5" cy="94.5" r="1.5" fill="#FFFDF7" />
            <circle cx="136" cy="96" r="4.5" fill="#2B211C" />
            <circle cx="134.5" cy="94.5" r="1.5" fill="#FFFDF7" />
            <polygon points="122,106 117,101 127,101" fill="#B83B2B" />
            <path d="M115 112 Q122 118 129 112" stroke="#2B211C" strokeWidth="2.2" fill="none" strokeLinecap="round" />

            {/* Paw holding wand */}
            <circle cx="80" cy="144" r="8" fill="#9C6644" stroke="#2B211C" strokeWidth="2" />
          </svg>
        )}
      </div>
    </button>
  );
}
