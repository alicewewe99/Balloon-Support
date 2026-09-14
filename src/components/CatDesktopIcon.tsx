interface CatDesktopIconProps {
  onClick?: () => void;
  isJumping?: boolean;
  className?: string;
  size?: number;
}

export function CatDesktopIcon({
  onClick,
  isJumping,
  className = '',
  size,
}: CatDesktopIconProps) {
  return (
    <div
      onClick={onClick}
      style={size ? { width: size, height: size } : undefined}
      className={`relative cursor-pointer select-none transition-transform duration-200 hover:scale-105 active:scale-95 ${
        isJumping ? 'active-jump' : ''
      } ${className}`}
      title="點點氣球貓咪獲得好心情！"
    >
      <svg
        viewBox="0 0 512 512"
        className="w-full h-full drop-shadow-md rounded-[22%]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="cat-icon-squircle">
            <rect x="0" y="0" width="512" height="512" rx="112" ry="112" />
          </clipPath>

          <linearGradient id="c-room-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF5E9" />
            <stop offset="50%" stopColor="#FFEAD2" />
            <stop offset="100%" stopColor="#FCDCB8" />
          </linearGradient>

          <radialGradient id="c-sun-glow" cx="80%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFDF0" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#FFE8B8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FFD494" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="c-desk-wood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D4935A" />
            <stop offset="25%" stopColor="#BF7E45" />
            <stop offset="60%" stopColor="#A76832" />
            <stop offset="100%" stopColor="#7E471E" />
          </linearGradient>

          <radialGradient id="c-balloon-pink" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFD1D8" />
            <stop offset="45%" stopColor="#FFA8B6" />
            <stop offset="100%" stopColor="#F2798F" />
          </radialGradient>
          <radialGradient id="c-balloon-blue" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#D6EEFF" />
            <stop offset="50%" stopColor="#9AD5FD" />
            <stop offset="100%" stopColor="#67B6F2" />
          </radialGradient>
          <radialGradient id="c-balloon-yellow" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#FFF9D2" />
            <stop offset="50%" stopColor="#FDE482" />
            <stop offset="100%" stopColor="#F5CA48" />
          </radialGradient>
          <radialGradient id="c-balloon-cyan" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#E2FAF7" />
            <stop offset="50%" stopColor="#A1EFE6" />
            <stop offset="100%" stopColor="#62D8CC" />
          </radialGradient>
          <radialGradient id="c-balloon-purple" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#F3E5FF" />
            <stop offset="50%" stopColor="#DAB2FB" />
            <stop offset="100%" stopColor="#BA86EA" />
          </radialGradient>

          <radialGradient id="c-cat-iris" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#3A2016" />
            <stop offset="70%" stopColor="#1F110B" />
            <stop offset="100%" stopColor="#120A06" />
          </radialGradient>

          <radialGradient id="c-cat-blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF7B8E" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#FF94A4" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFA8B6" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g clipPath="url(#cat-icon-squircle)">
          {/* Room Background */}
          <rect width="512" height="512" fill="url(#c-room-bg)" />

          {/* Window & Golden Sun Rays */}
          <g opacity="0.85">
            <rect x="340" y="0" width="172" height="280" fill="#FFECC2" opacity="0.6" />
            <rect x="340" y="0" width="14" height="280" fill="#E8B078" />
            <rect x="500" y="0" width="12" height="280" fill="#E8B078" />
            <rect x="340" y="120" width="172" height="12" fill="#E8B078" />
            <rect x="420" y="0" width="10" height="280" fill="#E8B078" />
            <path d="M430 80 Q460 60 500 70 Q480 120 440 110 Z" fill="#C5E397" opacity="0.7" />
            <path d="M360 90 Q390 70 420 85 Q400 120 370 115 Z" fill="#B3D982" opacity="0.7" />
          </g>

          <rect width="512" height="512" fill="url(#c-sun-glow)" />

          {/* Hanging Heart Note Upper Left */}
          <g transform="translate(68, 6) rotate(-4)">
            <rect x="0" y="0" width="38" height="46" rx="4" fill="#FFFFFF" stroke="#E6D3C1" strokeWidth="1.5" />
            <path d="M19 16 C19 12 13 9 10 13 C7 17 19 28 19 28 C19 28 31 17 28 13 C25 9 19 12 19 16 Z" fill="#F87171" />
            <circle cx="19" cy="4" r="2.5" fill="#E08365" />
          </g>

          {/* Potted Plant */}
          <g transform="translate(-10, -5)">
            <path d="M0 60 Q40 40 70 65 Q90 85 85 110 Q50 90 0 60 Z" fill="#40693E" />
            <path d="M30 45 Q70 20 100 40 Q110 70 85 75 Q60 55 30 45 Z" fill="#5A8A55" />
            <path d="M50 80 Q90 70 110 95 Q100 120 75 115 Q60 100 50 80 Z" fill="#71A36B" />
            <path d="M10 110 Q45 100 65 125 Q50 145 25 140 Q10 130 10 110 Z" fill="#527F4D" />
            <path d="M40 40 Q65 30 85 45" stroke="#93C78C" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M20 70 Q50 60 70 75" stroke="#93C78C" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M0 160 L45 160 L55 220 L0 220 Z" fill="#FFFFFF" stroke="#E5D6C5" strokeWidth="2" opacity="0.9" />
          </g>

          {/* Balloons Cluster */}
          <g className="animate-balloons">
            {/* Strings */}
            <path d="M140 100 Q145 170 220 280 Q290 350 355 385" stroke="#C2B29F" strokeWidth="1.8" fill="none" />
            <path d="M245 105 Q230 180 270 270 Q315 340 355 385" stroke="#C2B29F" strokeWidth="1.8" fill="none" />
            <path d="M125 210 Q140 260 220 330 Q290 370 355 385" stroke="#C2B29F" strokeWidth="1.8" fill="none" />
            <path d="M120 155 Q150 220 250 310 Q310 360 355 385" stroke="#C2B29F" strokeWidth="1.8" fill="none" />
            <path d="M200 170 Q215 240 280 320 Q325 365 355 385" stroke="#C2B29F" strokeWidth="1.8" fill="none" />

            {/* Purple Balloon */}
            <g transform="translate(140, 75) rotate(-10)">
              <ellipse cx="0" cy="0" rx="46" ry="58" fill="url(#c-balloon-purple)" />
              <polygon points="0,56 -6,65 6,65" fill="#BA86EA" />
              <ellipse cx="-16" cy="-18" rx="12" ry="22" fill="#FFFFFF" opacity="0.6" transform="rotate(-20 -16 -18)" />
            </g>

            {/* Yellow Balloon */}
            <g transform="translate(245, 80) rotate(12)">
              <ellipse cx="0" cy="0" rx="46" ry="56" fill="url(#c-balloon-yellow)" />
              <polygon points="0,54 -6,63 6,63" fill="#F5CA48" />
              <ellipse cx="-16" cy="-16" rx="11" ry="20" fill="#FFFFFF" opacity="0.65" transform="rotate(-18 -16 -16)" />
            </g>

            {/* Mint Cyan Balloon */}
            <g transform="translate(108, 175) rotate(-15)">
              <ellipse cx="0" cy="0" rx="48" ry="58" fill="url(#c-balloon-cyan)" />
              <polygon points="0,56 -6,65 6,65" fill="#62D8CC" />
              <ellipse cx="-16" cy="-18" rx="12" ry="22" fill="#FFFFFF" opacity="0.7" transform="rotate(-20 -16 -18)" />
            </g>

            {/* Blue Balloon */}
            <g transform="translate(202, 125) rotate(8)">
              <ellipse cx="0" cy="0" rx="48" ry="60" fill="url(#c-balloon-blue)" />
              <polygon points="0,58 -6,67 6,67" fill="#67B6F2" />
              <ellipse cx="-16" cy="-18" rx="12" ry="22" fill="#FFFFFF" opacity="0.7" transform="rotate(-20 -16 -18)" />
            </g>

            {/* Pink Balloon (Front Hero) */}
            <g transform="translate(126, 125) rotate(-5)">
              <ellipse cx="0" cy="0" rx="52" ry="65" fill="url(#c-balloon-pink)" />
              <polygon points="0,63 -7,73 7,73" fill="#F2798F" />
              <ellipse cx="-18" cy="-20" rx="14" ry="25" fill="#FFFFFF" opacity="0.75" transform="rotate(-22 -18 -20)" />
              <circle cx="-12" cy="18" r="4" fill="#FFFFFF" opacity="0.4" />
            </g>
          </g>

          {/* Cat Tail */}
          <g className="animate-tail" transform="translate(70, 280)">
            <path d="M70 120 C10 120 -10 60 10 30 C25 10 50 20 40 45 C30 70 50 85 90 95 Z" fill="#D2A374" stroke="#5C381E" strokeWidth="3" />
            <path d="M12 40 Q25 45 35 42" stroke="#5C381E" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M8 65 Q28 70 42 66" stroke="#5C381E" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M22 92 Q45 95 62 88" stroke="#5C381E" strokeWidth="6" strokeLinecap="round" fill="none" />
            <circle cx="15" cy="28" r="7" fill="#FFF6EA" />
          </g>

          {/* Cat Body */}
          <path d="M165 420 C165 310 210 275 275 275 C340 275 390 310 395 420 Z" fill="#D9AB7E" stroke="#5C381E" strokeWidth="3.5" />
          <path d="M185 365 Q215 375 225 395" stroke="#5C381E" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M190 330 Q225 345 235 360" stroke="#5C381E" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M375 365 Q345 375 335 395" stroke="#5C381E" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M370 330 Q335 345 325 360" stroke="#5C381E" strokeWidth="6" strokeLinecap="round" fill="none" />

          {/* Fluffy White Chest */}
          <path d="M225 300 C225 285 330 285 330 300 C345 360 330 420 275 420 C220 420 210 360 225 300 Z" fill="#FFF9F0" />

          {/* Ears */}
          <path d="M150 190 C140 140 170 95 190 98 C205 102 220 140 220 175 Z" fill="#D2A374" stroke="#5C381E" strokeWidth="3.5" />
          <path d="M160 180 C155 145 175 115 188 118 C198 122 208 150 205 175 Z" fill="#FFAEBE" />
          <path d="M162 170 Q178 165 185 175" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M165 155 Q180 152 188 162" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          <path d="M400 190 C410 140 380 95 360 98 C345 102 330 140 330 175 Z" fill="#D2A374" stroke="#5C381E" strokeWidth="3.5" />
          <path d="M390 180 C395 145 375 115 362 118 C352 122 342 150 345 175 Z" fill="#FFAEBE" />
          <path d="M388 170 Q372 165 365 175" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M385 155 Q370 152 362 162" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Head Base */}
          <ellipse cx="275" cy="225" rx="122" ry="105" fill="#D9AB7E" stroke="#5C381E" strokeWidth="3.5" />

          {/* Forehead Stripes */}
          <path d="M275 125 L275 170" stroke="#5C381E" strokeWidth="6.5" strokeLinecap="round" />
          <path d="M255 130 Q260 150 258 172" stroke="#5C381E" strokeWidth="6" strokeLinecap="round" />
          <path d="M235 140 Q244 158 240 176" stroke="#5C381E" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M216 156 Q228 170 224 186" stroke="#5C381E" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M295 130 Q290 150 292 172" stroke="#5C381E" strokeWidth="6" strokeLinecap="round" />
          <path d="M315 140 Q306 158 310 176" stroke="#5C381E" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M334 156 Q322 170 326 186" stroke="#5C381E" strokeWidth="5.5" strokeLinecap="round" />

          {/* Cheek Stripes */}
          <path d="M165 242 Q195 240 215 246" stroke="#5C381E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M172 262 Q200 258 220 268" stroke="#5C381E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M385 242 Q355 240 335 246" stroke="#5C381E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M378 262 Q350 258 330 268" stroke="#5C381E" strokeWidth="4.5" strokeLinecap="round" />

          {/* Cream Muzzle */}
          <path d="M185 240 C175 285 200 315 275 315 C350 315 375 285 365 240 C340 215 210 215 185 240 Z" fill="#FFF8F0" />
          <ellipse cx="205" cy="256" rx="26" ry="18" fill="url(#c-cat-blush)" />
          <ellipse cx="345" cy="256" rx="26" ry="18" fill="url(#c-cat-blush)" />

          {/* Whiskers */}
          <g stroke="#5C381E" strokeWidth="1.8" strokeLinecap="round" opacity="0.65">
            <path d="M188 250 Q145 244 125 246" />
            <path d="M190 260 Q148 262 128 270" />
            <path d="M192 270 Q155 280 135 292" />
            <path d="M362 250 Q405 244 425 246" />
            <path d="M360 260 Q402 262 422 270" />
            <path d="M358 270 Q395 280 415 292" />
          </g>

          {/* Eyes */}
          <g transform="translate(226, 222)">
            <ellipse cx="0" cy="0" rx="21" ry="24" fill="url(#c-cat-iris)" />
            <path d="M-17 4 C-17 17 17 17 17 4 C14 14 -14 14 -17 4 Z" fill="#8B4D22" opacity="0.85" />
            <circle cx="-6" cy="-7" r="8" fill="#FFFFFF" />
            <circle cx="8" cy="8" r="3.8" fill="#FFFFFF" />
            <circle cx="-9" cy="8" r="1.8" fill="#FFFFFF" opacity="0.8" />
            <path d="M-22 -8 Q0 -25 22 -6" stroke="#2B140A" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
          <g transform="translate(324, 222)">
            <ellipse cx="0" cy="0" rx="21" ry="24" fill="url(#c-cat-iris)" />
            <path d="M-17 4 C-17 17 17 17 17 4 C14 14 -14 14 -17 4 Z" fill="#8B4D22" opacity="0.85" />
            <circle cx="-6" cy="-7" r="8" fill="#FFFFFF" />
            <circle cx="8" cy="8" r="3.8" fill="#FFFFFF" />
            <circle cx="-9" cy="8" r="1.8" fill="#FFFFFF" opacity="0.8" />
            <path d="M-22 -6 Q0 -25 22 -8" stroke="#2B140A" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>

          {/* Nose & Mouth */}
          <path d="M275 238 L269 231 C272 230 278 230 281 231 Z" fill="#E87687" stroke="#5C381E" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M275 238 L275 244" stroke="#5C381E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M255 242 Q265 248 275 244 Q285 248 295 242" stroke="#5C381E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M260 245 Q275 247 290 245 Q295 272 275 273 Q255 272 260 245 Z" fill="#8A2534" stroke="#5C381E" strokeWidth="2" />
          <path d="M264 256 Q275 252 286 256 Q288 270 275 271 Q262 270 264 256 Z" fill="#FF8297" />
          <polygon points="266,245 270,245 268,250" fill="#FFFFFF" />

          {/* Clasped Paws */}
          <path d="M370 380 Q365 315 340 320 C325 322 315 345 328 375 Z" fill="#D9AB7E" stroke="#5C381E" strokeWidth="3" />
          <path d="M330 385 Q350 330 365 330 C380 330 395 355 380 390 Z" fill="#D9AB7E" stroke="#5C381E" strokeWidth="3" />
          <ellipse cx="342" cy="358" rx="16" ry="18" fill="#FFFBF5" stroke="#5C381E" strokeWidth="2.8" transform="rotate(25 342 358)" />
          <path d="M336 348 Q346 352 344 362" stroke="#5C381E" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M344 354 Q352 360 348 368" stroke="#5C381E" strokeWidth="2" fill="none" strokeLinecap="round" />
          <ellipse cx="366" cy="362" rx="16" ry="18" fill="#FFFBF5" stroke="#5C381E" strokeWidth="2.8" transform="rotate(-20 366 362)" />
          <path d="M372 352 Q362 356 364 366" stroke="#5C381E" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M364 358 Q356 364 360 372" stroke="#5C381E" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M345 345 L352 385 L356 425" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M352 348 L356 385 L362 425" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />

          {/* Speech Bubble with Heart */}
          <g transform="translate(362, 75)">
            <path d="M20 0 C42 0 65 14 65 34 C65 52 46 64 28 64 C20 64 12 66 2 73 C6 66 6 62 5 58 C-2 52 -5 43 -5 34 C-5 14 8 0 20 0 Z" fill="#FFFFFF" stroke="#4A2E19" strokeWidth="3" />
            <path d="M28 22 C28 16 20 12 16 17 C12 22 28 38 28 38 C28 38 44 22 40 17 C36 12 28 16 28 22 Z" fill="#E63946" />
            <ellipse cx="20" cy="18" rx="2.5" ry="4" fill="#FFA5A5" transform="rotate(-30 20 18)" />
          </g>

          {/* Wood Table & Props */}
          <path d="M0 405 L512 390 L512 512 L0 512 Z" fill="url(#c-desk-wood)" />
          <path d="M0 405 L512 390" stroke="#E8AA74" strokeWidth="4" />
          <path d="M0 415 L512 400" stroke="#7A421A" strokeWidth="3" opacity="0.6" />

          {/* Mug */}
          <g transform="translate(20, 335)">
            <ellipse cx="60" cy="135" rx="55" ry="18" fill="#B37C4E" stroke="#8A5A32" strokeWidth="2" />
            <ellipse cx="60" cy="132" rx="52" ry="16" fill="#C99465" />
            <ellipse cx="60" cy="130" rx="44" ry="14" fill="#EBE3D8" />
            <path d="M16 55 L18 125 C18 135 102 135 102 125 L104 55 Z" fill="#FFFDF8" stroke="#4A2E19" strokeWidth="3.5" />
            <ellipse cx="60" cy="55" rx="44" ry="12" fill="#EAE2D5" stroke="#4A2E19" strokeWidth="3.5" />
            <ellipse cx="60" cy="56" rx="39" ry="9" fill="#543118" />
            <ellipse cx="58" cy="57" rx="33" ry="6" fill="#754727" opacity="0.7" />
            <path d="M16 65 C-12 65 -12 110 18 115" stroke="#4A2E19" strokeWidth="10" fill="none" strokeLinecap="round" />
            <path d="M16 65 C-8 65 -8 110 18 115" stroke="#FFFDF8" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <text x="60" y="86" fontFamily="'Fredoka', 'Noto Sans TC', sans-serif" fontWeight="700" fontSize="12" fill="#3D2516" textAnchor="middle">Good</text>
            <text x="60" y="100" fontFamily="'Fredoka', 'Noto Sans TC', sans-serif" fontWeight="700" fontSize="12" fill="#3D2516" textAnchor="middle">Food</text>
            <text x="60" y="114" fontFamily="'Fredoka', 'Noto Sans TC', sans-serif" fontWeight="700" fontSize="11" fill="#3D2516" textAnchor="middle">Good Day</text>
            <path d="M54 122 Q60 127 66 122" stroke="#3D2516" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>

          {/* Notebook & Pen */}
          <g transform="translate(285, 410) rotate(-6)">
            <rect x="0" y="0" width="220" height="150" rx="16" fill="#FAF6EE" stroke="#4A2E19" strokeWidth="3" />
            <line x1="30" y1="0" x2="30" y2="150" stroke="#F0E3D0" strokeWidth="2" />
            <path d="M125 45 C125 40 118 36 114 41 C110 46 125 60 125 60 C125 60 140 46 136 41 C132 36 125 40 125 45 Z" fill="#8D5B4C" />
            <g stroke="#3D2516" strokeWidth="3" fill="none">
              <ellipse cx="14" cy="20" rx="8" ry="5" />
              <ellipse cx="14" cy="40" rx="8" ry="5" />
              <ellipse cx="14" cy="60" rx="8" ry="5" />
              <ellipse cx="14" cy="80" rx="8" ry="5" />
              <ellipse cx="14" cy="100" rx="8" ry="5" />
              <ellipse cx="14" cy="120" rx="8" ry="5" />
            </g>
            <g transform="translate(145, 10) rotate(15)">
              <rect x="0" y="0" width="12" height="90" rx="6" fill="#2E4F3E" stroke="#1D3328" strokeWidth="2" />
              <rect x="0" y="24" width="12" height="3" fill="#D4AF37" />
              <rect x="0" y="70" width="12" height="2" fill="#D4AF37" />
              <polygon points="2,90 10,90 6,102" fill="#D4AF37" />
              <circle cx="6" cy="102" r="1.5" fill="#1C1C1C" />
              <rect x="10" y="8" width="3" height="25" rx="1.5" fill="#D4AF37" />
            </g>
          </g>

          {/* Border Outline */}
          <rect x="1.5" y="1.5" width="509" height="509" rx="111" ry="111" fill="none" stroke="#D3B496" strokeWidth="3" opacity="0.65" />
        </g>
      </svg>
    </div>
  );
}
