import React from 'react';

interface FramedArtVisualProps {
  variantId?: string;
  className?: string;
}

export const FramedArtVisual: React.FC<FramedArtVisualProps> = ({
  variantId = 'frame-black',
  className = '',
}) => {
  const isCrimsonEdition = variantId === 'frame-crimson';
  const isWhiteFrame = variantId === 'frame-white';

  const frameColor = isWhiteFrame ? '#F8F8F6' : '#121212';
  const frameStroke = isWhiteFrame ? '#D4D4D0' : '#262626';
  const paperBg = isCrimsonEdition ? '#B8142B' : '#FAF9F6';
  const primaryBlock = isCrimsonEdition ? '#111111' : '#111111';
  const accentCircle = isCrimsonEdition ? '#FAF9F6' : '#C8102E';
  const secondaryLine = isCrimsonEdition ? 'rgba(255,255,255,0.28)' : 'rgba(17,17,17,0.14)';

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#ECECE9] via-[#E8E8E5] to-[#DFDFDC] ${className}`}
      aria-label="تابلو فاين‌آرت نقطه قرمز ۰۱"
    >
      {/* Subtle architectural directional light sweep */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 48%, rgba(0,0,0,0.06) 100%)',
        }}
      />

      {/* Floor / console surface plane */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-[#D4D4D0] to-[#DFDFDC] border-t border-black/[0.04]" />

      {/* Framed fine art object */}
      <svg
        viewBox="0 0 320 260"
        className="relative z-10 w-[76%] h-[82%] drop-shadow-[0_18px_24px_rgba(0,0,0,0.16)]"
        role="img"
        aria-label="تابلو فاين‌آرت با قاب مینیمال و ترکیب هندسی قرمز، مشکی و سفید"
      >
        {/* Ground shadow */}
        <ellipse cx="164" cy="242" rx="76" ry="6" fill="rgba(0,0,0,0.14)" />

        {/* Outer aluminum frame */}
        <rect
          x="76"
          y="16"
          width="168"
          height="220"
          rx="1.5"
          fill={frameColor}
          stroke={frameStroke}
          strokeWidth="1.5"
        />

        {/* Museum passe-partout mat */}
        <rect x="84" y="24" width="152" height="204" fill="#FFFFFF" />

        {/* Inner bevel shadow of mat */}
        <rect
          x="102"
          y="42"
          width="116"
          height="168"
          fill={paperBg}
          stroke="rgba(0,0,0,0.08)"
          strokeWidth="1"
        />

        {/* Architectural geometric artwork */}
        <g>
          {/* Minimalist black monolith */}
          <rect x="102" y="128" width="66" height="82" fill={primaryBlock} />

          {/* Architectural arch cutout */}
          <path
            d="M 118 210 L 118 166 A 17 17 0 0 1 152 166 L 152 210 Z"
            fill={paperBg}
          />

          {/* Signature red circle focal point */}
          <circle cx="176" cy="94" r="24" fill={accentCircle} />

          {/* Fine architectural alignment hairlines */}
          <line
            x1="102"
            y1="94"
            x2="218"
            y2="94"
            stroke={secondaryLine}
            strokeWidth="0.75"
          />
          <line
            x1="168"
            y1="42"
            x2="168"
            y2="210"
            stroke={secondaryLine}
            strokeWidth="0.75"
          />
        </g>

        {/* Subtle matte glass reflection sheen */}
        <polygon
          points="84,24 148,24 98,228 84,228"
          fill="rgba(255,255,255,0.09)"
        />
      </svg>
    </div>
  );
};
