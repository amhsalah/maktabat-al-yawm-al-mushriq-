import React, { useState } from 'react';

interface LogoProps {
  compact?: boolean;
  light?: boolean;
}

export const BrandLogo: React.FC<LogoProps> = ({ compact = false, light = true }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex items-center gap-3.5 select-none">
      <div className="relative h-16 sm:h-[72px] w-auto min-w-[64px] flex items-center justify-center shrink-0">
        {!imgError ? (
          <img
            src="./assets/logo.png"
            alt="شعار مكتبة اليوم المشرق"
            onError={() => setImgError(true)}
            className="h-full w-auto max-w-[150px] object-contain drop-shadow-[0_0_12px_rgba(240,199,107,0.75)] drop-shadow-[0_0_22px_rgba(255,255,255,0.45)]"
          />
        ) : (
          <svg viewBox="0 0 64 64" className="w-12 h-12" width="48" height="48" aria-hidden="true">
            <path
              d="M12 48 C22 40, 32 40, 32 48 C32 40, 42 40, 52 48"
              fill="none"
              stroke="#F0C76B"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path d="M32 10 L32 44" stroke="#D49B35" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M26 36 L32 48 L38 36 Z" fill="#F0C76B" />
            <circle cx="32" cy="14" r="4.5" fill="#F0C76B" />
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
