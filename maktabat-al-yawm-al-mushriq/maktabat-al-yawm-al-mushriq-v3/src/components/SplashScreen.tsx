import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  durationMs?: number;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ durationMs = 3000 }) => {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, Math.max(durationMs - 550, 500));

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, durationMs);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [durationMs]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[999] flex flex-col items-center justify-center bg-gradient-to-bl from-[#0B192E] via-[#132A4A] to-[#0B192E] text-white transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
          <div className="absolute inset-1 rounded-full border border-[#D49B35]/35 animate-ping pointer-events-none" />

          <div
            className="absolute inset-0 rounded-full border-8 border-white/15 border-t-[#D49B35] animate-spin"
            style={{ animationDuration: '1.15s' }}
          />

          <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/95 border-2 border-[#D49B35]/80 shadow-2xl flex items-center justify-center overflow-hidden p-2 transition-transform duration-300 hover:scale-105">
            {!imgError ? (
              <img
                src="./assets/logo.png"
                alt="شعار مكتبة اليوم المشرق"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain"
              />
            ) : (
              <span className="text-[#132A4A] font-extrabold text-sm">اليوم المشرق</span>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <div className="font-extrabold text-lg text-white">اليوم المشرق</div>
          <p className="text-xs font-semibold text-[#F0C76B]">
            مكتبة وقرطاسية • المدينة المنورة
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVisible(false)}
          className="text-xs font-semibold text-slate-300 hover:text-[#F0C76B] underline underline-offset-4"
        >
          دخول مباشر
        </button>
      </div>
    </div>
  );
};
