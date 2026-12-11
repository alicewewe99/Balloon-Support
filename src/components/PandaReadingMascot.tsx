import { useState } from 'react';
import pandaGouacheImg from '../assets/images/panda_reading_gouache_1796997469867.jpg';

interface PandaReadingMascotProps {
  onClick?: () => void;
  isJumping?: boolean;
  className?: string;
  size?: number;
}

export function PandaReadingMascot({
  onClick,
  isJumping,
  className = '',
  size = 184,
}: PandaReadingMascotProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      style={{ width: size, height: size }}
      className={`group relative cursor-pointer select-none rounded-[24px] p-1.5 bg-[#FFFDF7] border-2 border-[#D59233]/70 shadow-md transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B2B] ${
        isJumping ? 'active-jump' : ''
      } ${className}`}
      title="點一點正在看書的眼鏡貓熊，獲得今日份溫柔鼓勵"
      aria-label="點一點正在看書的眼鏡貓熊"
    >
      {/* Inner folk frame */}
      <div className="w-full h-full rounded-[18px] overflow-hidden border border-[#B83B2B]/35 bg-[#F6EFE2] relative">
        {!imgFailed ? (
          <img
            src={pandaGouacheImg}
            alt="戴著圓眼鏡看書的民俗水粉畫貓熊"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          /* Fallback Folk Gouache SVG Panda Reading with Glasses */
          <svg
            viewBox="0 0 240 240"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="240" height="240" fill="#F6EFE2" />
            {/* Decorative floral frame */}
            <circle cx="30" cy="30" r="12" fill="#B83B2B" opacity="0.85" />
            <circle cx="210" cy="30" r="12" fill="#D59233" opacity="0.85" />
            <circle cx="30" cy="210" r="12" fill="#D59233" opacity="0.85" />
            <circle cx="210" cy="210" r="12" fill="#B83B2B" opacity="0.85" />
            {/* Panda Ears */}
            <circle cx="78" cy="68" r="20" fill="#2B211C" />
            <circle cx="162" cy="68" r="20" fill="#2B211C" />
            {/* Panda Body & Vest */}
            <path d="M68 188 C68 136 172 136 172 188 Z" fill="#B83B2B" />
            <path d="M96 142 C96 168 144 168 144 142 Z" fill="#FFFDF7" />
            {/* Panda Head */}
            <ellipse cx="120" cy="105" rx="50" ry="44" fill="#FFFDF7" stroke="#2B211C" strokeWidth="3" />
            {/* Eye Patches */}
            <ellipse cx="98" cy="103" rx="14" ry="11" transform="rotate(-18 98 103)" fill="#2B211C" />
            <ellipse cx="142" cy="103" rx="14" ry="11" transform="rotate(18 142 103)" fill="#2B211C" />
            {/* Eyes */}
            <circle cx="100" cy="102" r="4" fill="#FFFDF7" />
            <circle cx="140" cy="102" r="4" fill="#FFFDF7" />
            {/* Brass Round Glasses */}
            <circle cx="98" cy="103" r="17" fill="none" stroke="#D59233" strokeWidth="3" />
            <circle cx="142" cy="103" r="17" fill="none" stroke="#D59233" strokeWidth="3" />
            <path d="M115 103 Q120 100 125 103" stroke="#D59233" strokeWidth="3" fill="none" />
            {/* Nose & Smile */}
            <ellipse cx="120" cy="117" rx="7" ry="4.5" fill="#2B211C" />
            <path d="M113 125 Q120 131 127 125" stroke="#2B211C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Open Book */}
            <path d="M62 162 L120 172 L178 162 L172 208 L120 216 L68 208 Z" fill="#D59233" stroke="#2B211C" strokeWidth="2.5" />
            <path d="M68 158 L120 168 L120 208 L72 200 Z" fill="#FFFDF7" stroke="#2B211C" strokeWidth="2" />
            <path d="M172 158 L120 168 L120 208 L168 200 Z" fill="#FFFDF7" stroke="#2B211C" strokeWidth="2" />
            {/* Paws holding book */}
            <ellipse cx="68" cy="182" rx="11" ry="14" fill="#2B211C" />
            <ellipse cx="172" cy="182" rx="11" ry="14" fill="#2B211C" />
          </svg>
        )}
      </div>
    </button>
  );
}
