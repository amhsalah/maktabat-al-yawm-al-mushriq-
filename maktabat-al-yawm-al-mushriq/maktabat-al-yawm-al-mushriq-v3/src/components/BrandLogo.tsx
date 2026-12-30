import React, { useState } from 'react';

interface LogoProps {
  compact?: boolean;
  light?: boolean;
}

export const BrandLogo: React.FC<LogoProps> = ({ compact = false, light = true }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex items-center gap-3.5 select-none">
      <div className="relative w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-2xl bg-[#0B192E] border-2 border-[#D49B35]/80 flex items-center justify-center shadow-lg shrink-0 overflow-hidden">
        {!imgError ? (
          <img
            src="./assets/logo.png"
            alt="شعار مكتبة اليوم المشرق"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain bg-white/95 p-1.5"
          />
        ) : (
          <svg viewBox="0 0 64 64" className="w-11 h-11" width="44" height="44" aria-hidden="true">
            <path
              d="M12 48 C22 40, 32 40, 32 48 C32 40, 42 40, 52 48"
              fill="none"
              stroke="#F0C76B"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path d="M32 10 L32 44" stroke="#D49B35" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M26 36 L32 48 L38 36 Z" fill="#F0C76B" />
            <circle cx="32" cy="14" r="4" fill="#F0C76B" />
          </svg>
        )}
      </div>

      {!compact && (
        <div className="leading-tight text-right">
          <div className={`font-extrabold text-lg sm:text-xl ${light ? 'text-white' : 'text-[#132A4A]'}`}>
            اليوم المشرق
          </div>
          <div className="text-xs font-semibold text-[#D49B35]">
            مكتبة وقرطاسية • المدينة المنورة
          </div>
        </div>
      )}
    </div>
  );
};
