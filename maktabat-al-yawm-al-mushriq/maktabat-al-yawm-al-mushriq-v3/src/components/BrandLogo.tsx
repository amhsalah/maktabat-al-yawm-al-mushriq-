import React, { useState } from 'react';

interface LogoProps {
  compact?: boolean;
  light?: boolean;
}

export const BrandLogo: React.FC<LogoProps> = ({ compact = false, light = true }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex items-center gap-3.5 select-none">
      <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0B192E] border border-[#D49B35]/70 flex items-center justify-center shadow-lg shrink-0 overflow-hidden">
        {!imgError ? (
          <img
            src="./assets/logo.png"
            alt="شعار مكتبة اليوم المشرق"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain bg-white/95 p-1"
          />
        ) : (
          <svg viewBox="0 0 64 64" className="w-9 h-9" width="36" height="36" aria-hidden="true">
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
          <div
            style={{ fontFamily: "'Aref Ruqaa', 'Cairo', serif" }}
            className={`font-bold text-xl sm:text-2xl tracking-normal ${
              light ? 'text-white' : 'text-[#132A4A]'
            }`}
          >
            اليوم المشرق
          </div>
          <div className="text-xs font-semibold text-[#D49B35] mt-0.5">
            مكتبة وقرطاسية • المدينة المنورة
          </div>
        </div>
      )}
    </div>
  );
};
