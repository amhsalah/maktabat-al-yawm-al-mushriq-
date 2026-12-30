import React, { useState } from 'react';

interface LogoProps {
  compact?: boolean;
  light?: boolean;
}

export const BrandLogo: React.FC<LogoProps> = ({ compact = false, light = true }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex items-center gap-3.5 select-none">
      <div className="relative w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-2xl bg-[#F6EFE2] border-2 border-[#D49B35]/85 flex items-center justify-center shadow-lg shrink-0 overflow-hidden p-0.5">
        {!imgError ? (
          <img
            src="./assets/logo.png"
            alt="شعار مكتبة اليوم المشرق"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain scale-125 transition-transform duration-300"
          />
        ) : (
          <svg viewBox="0 0 64 64" className="w-12 h-12 scale-110" width="48" height="48" aria-hidden="true">
            <path
              d="M12 48 C22 40, 32 40, 32 48 C32 40, 42 40, 52 48"
              fill="none"
              stroke="#D49B35"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path d="M32 10 L32 44" stroke="#132A4A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M26 36 L32 48 L38 36 Z" fill="#D49B35" />
            <circle cx="32" cy="14" r="4" fill="#132A4A" />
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
