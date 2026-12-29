import { useState } from 'react';

const CANDY_HOUSE_CAT_IMG =
  '/assets/aistudio/B3B2302C-F67A-48F7-8929-1A96C7410E02_87f781d0.png';

interface CandyHouseCatMascotProps {
  onClick?: () => void;
  isJumping?: boolean;
  className?: string;
  size?: number;
}

export function CandyHouseCatMascot({
  onClick,
  isJumping,
  className = '',
  size = 200,
}: CandyHouseCatMascotProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      id="candy-cat-avatar"
      type="button"
      onClick={onClick}
      style={{ width: size, height: size }}
      className={`group relative cursor-pointer select-none rounded-[24px] p-1.5 bg-[#FFFDF7] border-2 border-[#D59233]/70 shadow-md transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B2B] ${
        isJumping ? 'active-jump' : ''
      } ${className}`}
      title="點一點糖果屋貓咪，獲得今日份甜甜鼓勵"
      aria-label="點一點糖果屋貓咪"
    >
      <div className="w-full h-full rounded-[18px] overflow-hidden border border-[#B83B2B]/35 bg-[#F6EFE2] relative">
        {!imgFailed ? (
          <img
            src={CANDY_HOUSE_CAT_IMG}
            alt="糖果屋貓咪"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <svg
            viewBox="0 0 240 240"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="240" height="240" fill="#F6EFE2" />
            <polygon points="120,38 196,98 44,98" fill="#B83B2B" />
            <rect x="64" y="98" width="112" height="96" rx="10" fill="#D59233" />
            <circle cx="120" cy="148" r="34" fill="#2B211C" />
            <circle cx="108" cy="142" r="5" fill="#FFFDF7" />
            <circle cx="132" cy="142" r="5" fill="#FFFDF7" />
            <path
              d="M112 156 Q120 164 128 156"
              stroke="#FFFDF7"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>
    </button>
  );
}
