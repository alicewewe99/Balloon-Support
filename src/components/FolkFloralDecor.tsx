import React from 'react';

export function FolkCornerFloral({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Botanical vine curve */}
      <path
        d="M8 68 C14 42, 30 22, 64 12"
        stroke="#4E6E52"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path
        d="M18 46 C10 42, 8 34, 15 30 C21 34, 22 41, 18 46 Z"
        fill="#6A8B64"
      />
      <path
        d="M36 27 C34 19, 40 13, 47 16 C46 23, 41 28, 36 27 Z"
        fill="#4E6E52"
      />
      <path
        d="M27 42 C34 45, 42 42, 41 35 C34 33, 28 36, 27 42 Z"
        fill="#6A8B64"
      />
      {/* Stylized Folk Tulip / Flower */}
      <g transform="translate(18, 16) rotate(-25)">
        <path
          d="M0 14 C-7 10, -8 0, -2 -5 C0 -1, 0 5, 0 5 C0 5, 0 -1, 2 -5 C8 0, 7 10, 0 14 Z"
          fill="#B83B2B"
        />
        <path
          d="M-3 11 C-2 3, 2 3, 3 11 Z"
          fill="#D59233"
        />
      </g>
      {/* Ochre berries / dots */}
      <circle cx="56" cy="14" r="3" fill="#D59233" />
      <circle cx="64" cy="18" r="2.2" fill="#B83B2B" />
      <circle cx="14" cy="58" r="2.5" fill="#B83B2B" />
      <circle cx="24" cy="55" r="2" fill="#D59233" />
    </svg>
  );
}

export function FolkDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-[1px] flex-1 max-w-20 bg-gradient-to-r from-transparent to-[#D59233]/60" />
      <svg viewBox="0 0 64 24" className="w-12 h-5 shrink-0" fill="none">
        {/* Center folk flower */}
        <circle cx="32" cy="12" r="4.5" fill="#B83B2B" />
        <circle cx="32" cy="12" r="2" fill="#F3D99B" />
        <path d="M26 12 C22 8, 18 10, 18 12 C18 14, 22 16, 26 12 Z" fill="#4E6E52" />
        <path d="M38 12 C42 8, 46 10, 46 12 C46 14, 42 16, 38 12 Z" fill="#4E6E52" />
        <circle cx="11" cy="12" r="2" fill="#D59233" />
        <circle cx="53" cy="12" r="2" fill="#D59233" />
      </svg>
      <span className="h-[1px] flex-1 max-w-20 bg-gradient-to-l from-transparent to-[#D59233]/60" />
    </div>
  );
}
