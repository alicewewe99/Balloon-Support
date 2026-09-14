interface ChipmunkVectorProps {
  onClick?: () => void;
  isJumping?: boolean;
}

export function ChipmunkVector({ onClick, isJumping }: ChipmunkVectorProps) {
  return (
    <div
      id="chipmunk-avatar"
      onClick={onClick}
      className={`w-52 h-40 relative cursor-pointer select-none transition-transform duration-200 hover:scale-105 active:scale-95 ${
        isJumping ? 'active-jump' : ''
      }`}
      title="點點小花栗鼠獲得元氣加油！"
    >
      <svg viewBox="0 0 160 120" className="w-full h-full drop-shadow-sm" xmlns="http://www.w3.org/2000/svg">
        {/* Colorful Swaying Balloons (🎈 Purple, Yellow, Pink, Green, Blue) */}
        <g className="animate-balloons">
          {/* Balloon Strings connecting to hand */}
          <path d="M42 35 C42 45 68 75 68 75" stroke="#CBD5E1" strokeWidth="1" fill="none" />
          <path d="M60 25 C60 38 72 73 72 73" stroke="#CBD5E1" strokeWidth="1" fill="none" />
          <path d="M80 20 C80 35 74 74 74 74" stroke="#CBD5E1" strokeWidth="1" fill="none" />
          <path d="M98 28 C98 40 76 75 76 75" stroke="#CBD5E1" strokeWidth="1" fill="none" />
          <path d="M112 36 C112 46 78 76 78 76" stroke="#CBD5E1" strokeWidth="1" fill="none" />

          {/* Balloon 1: Purple */}
          <ellipse cx="42" cy="25" rx="11" ry="14" fill="#D9C1F2" />
          <polygon points="42,39 39,43 45,43" fill="#D9C1F2" />
          <ellipse cx="39" cy="21" rx="2.5" ry="4.5" fill="#FFFFFF" opacity="0.4" transform="rotate(-15 39 21)" />

          {/* Balloon 2: Yellow */}
          <ellipse cx="60" cy="15" rx="12" ry="15" fill="#FFECA3" />
          <polygon points="60,30 57,34 63,34" fill="#FFECA3" />
          <ellipse cx="57" cy="11" rx="2.5" ry="5" fill="#FFFFFF" opacity="0.4" transform="rotate(-15 57 11)" />

          {/* Balloon 3: Pink (Center/Big Hero) */}
          <ellipse cx="80" cy="10" rx="13" ry="16" fill="#FFB5B5" />
          <polygon points="80,26 77,30 83,30" fill="#FFB5B5" />
          <ellipse cx="76" cy="6" rx="3.5" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-15 76 6)" />

          {/* Balloon 4: Green */}
          <ellipse cx="98" cy="18" rx="11" ry="14" fill="#C1E9C1" />
          <polygon points="98,32 95,36 101,36" fill="#C1E9C1" />
          <ellipse cx="95" cy="14" rx="2.5" ry="4.5" fill="#FFFFFF" opacity="0.4" transform="rotate(-15 95 14)" />

          {/* Balloon 5: Blue */}
          <ellipse cx="112" cy="26" rx="11" ry="14" fill="#B5E2FF" />
          <polygon points="112,40 109,44 115,44" fill="#B5E2FF" />
          <ellipse cx="109" cy="22" rx="2.5" ry="4.5" fill="#FFFFFF" opacity="0.4" transform="rotate(-15 109 22)" />
        </g>

        {/* Chipmunk Tail (Behind body) */}
        <g className="animate-tail">
          <path d="M102 96 C118 89 122 66 112 56 C104 48 96 56 99 66 C102 76 96 86 106 96 Z" fill="#8D5B4C" />
          <path d="M105 89 C113 84 114 70 107 64 C102 59 98 64 100 71 C102 78 98 83 105 89 Z" fill="#FAF8F5" />
          <path d="M104 62 Q110 72 104 82" stroke="#3D2516" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>

        {/* Chipmunk Body */}
        <ellipse cx="76" cy="88" rx="20" ry="17" fill="#8D5B4C" />
        <ellipse cx="76" cy="88" rx="12" ry="12" fill="#FAF8F5" />
        
        {/* Back Stripes */}
        <path d="M87 77 L89 89 M91 79 L92 87" stroke="#3D2516" strokeWidth="2.5" strokeLinecap="round" />

        {/* Chipmunk Head */}
        <circle cx="76" cy="60" r="15" fill="#8D5B4C" />
        {/* Cream Muzzle */}
        <ellipse cx="65" cy="65" rx="7" ry="5.5" fill="#E8C39E" />
        <ellipse cx="87" cy="65" rx="7" ry="5.5" fill="#E8C39E" />
        
        {/* Rose pink blushes */}
        <circle cx="62" cy="65" r="3" fill="#FFB5B5" opacity="0.85" />
        <circle cx="90" cy="65" r="3" fill="#FFB5B5" opacity="0.85" />

        {/* Sparkly Eyes */}
        <circle cx="69" cy="57" r="2.5" fill="#3D2516" />
        <circle cx="67.8" cy="55.8" r="0.8" fill="#FFFFFF" />
        <circle cx="83" cy="57" r="2.5" fill="#3D2516" />
        <circle cx="81.8" cy="55.8" r="0.8" fill="#FFFFFF" />

        {/* Tiny Nose & Mouth */}
        <polygon points="76,59 74,57 78,57" fill="#3D2516" />
        <path d="M74 62 Q76 64 78 62" stroke="#3D2516" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        {/* White front buck teeth */}
        <rect x="75" y="62.5" width="2" height="2" fill="#FFFFFF" rx="0.3" />

        {/* Cute Ears with pink inside */}
        <ellipse cx="65" cy="49" rx="4" ry="6" fill="#8D5B4C" transform="rotate(-15 65 49)" />
        <ellipse cx="65" cy="49" rx="2.5" ry="4" fill="#FFB5B5" transform="rotate(-15 65 49)" opacity="0.7" />

        <ellipse cx="87" cy="49" rx="4" ry="6" fill="#8D5B4C" transform="rotate(15 87 49)" />
        <ellipse cx="87" cy="49" rx="2.5" ry="4" fill="#FFB5B5" transform="rotate(15 87 49)" opacity="0.7" />

        {/* Arm holding balloons */}
        <circle cx="73" cy="76" r="3.2" fill="#8D5B4C" />
        {/* Left arm resting on belly */}
        <circle cx="91" cy="85" r="2.7" fill="#8D5B4C" />
        {/* Feet */}
        <ellipse cx="66" cy="102" rx="4.5" ry="2.5" fill="#8D5B4C" />
        <ellipse cx="86" cy="102" rx="4.5" ry="2.5" fill="#8D5B4C" />
      </svg>
    </div>
  );
}
