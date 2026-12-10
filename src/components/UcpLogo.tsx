import React, { useState } from 'react';

interface UcpLogoProps {
  variant?: 'header' | 'footer' | 'compact';
  className?: string;
  onClick?: () => void;
}

export const UcpLogo: React.FC<UcpLogoProps> = ({ variant = 'header', className = '', onClick }) => {
  const isFooter = variant === 'footer';
  const isCompact = variant === 'compact';
  const [hasError, setHasError] = useState(false);

  // Official transparent UCP emblem permanent static asset paths (47KB WebP + lossless PNG fallback)
  const officialLogoPath = '/assets/ucp-logo-transparent.webp';
  const fallbackUrl = '/assets/aistudio/image_cf7cec83.png';

  return (
    <div 
      className={`flex items-center gap-3 sm:gap-3.5 md:gap-4 select-none cursor-pointer group shrink-0 ${className}`}
      onClick={onClick}
      title="University of Central Punjab Bahawalpur Campus"
    >
      {/* Official UCP Logo Asset - Permanent Transparent White Emblem */}
      <div className="relative shrink-0 flex items-center justify-center">
        {!hasError ? (
          <img
            src={officialLogoPath}
            alt="University of Central Punjab (UCP) Official Logo"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className={`transition-transform duration-300 group-hover:scale-[1.02] ${
              isFooter 
                ? 'w-20 sm:w-24 lg:w-28 xl:w-32' 
                : isCompact
                ? 'w-10'
                : 'w-10 sm:w-12 md:w-14 lg:w-18 xl:w-[80px]'
            }`}
            style={{
              objectFit: 'contain',
              aspectRatio: '1228 / 1281',
              filter: isFooter
                ? 'brightness(1.1) contrast(1.08) drop-shadow(0 2px 10px rgba(255, 255, 255, 0.16))'
                : 'brightness(1.1) contrast(1.08) drop-shadow(0 1px 6px rgba(255, 255, 255, 0.14))',
            }}
            onError={(e) => {
              const imgElement = e.target as HTMLImageElement;
              if (imgElement.src !== fallbackUrl && !imgElement.dataset.fallbackTried) {
                imgElement.dataset.fallbackTried = 'true';
                imgElement.src = fallbackUrl;
              } else {
                setHasError(true);
              }
            }}
          />
        ) : (
          /* Simple text fallback as instructed: "UCP" */
          <span className="text-xl sm:text-2xl font-bold tracking-wider text-white">
            UCP
          </span>
        )}
      </div>

      {/* Typography: Official, Balanced Academic Wordmark */}
      {!isCompact && (
        <div className="flex flex-col justify-center select-none min-w-max">
          <span 
            className={`text-white leading-tight tracking-[0.02em] transition-colors duration-200 group-hover:text-amber-200 whitespace-nowrap ${
              isFooter
                ? 'text-lg sm:text-xl md:text-2xl lg:text-[21px] xl:text-[26px] font-normal'
                : 'text-[15px] sm:text-[18px] md:text-[20px] lg:text-[22px] xl:text-[24px] font-normal'
            }`}
            style={{
              fontFamily: "'UnifrakturMaguntia', 'MedievalSharp', 'Old English Text MT', 'Cloister Black', 'Engravers Old English BT', serif",
              letterSpacing: '0.03em',
            }}
          >
            University of Central Punjab
          </span>

          <div className="flex items-center gap-1.5 sm:gap-2 pt-0.5 sm:pt-1">
            <span className="h-[1px] w-2.5 sm:w-5 bg-gradient-to-r from-transparent to-amber-400/80" />
            <span 
              className={`text-amber-400 font-semibold tracking-[0.2em] sm:tracking-[0.26em] uppercase transition-colors duration-200 group-hover:text-amber-300 ${
                isFooter 
                  ? 'text-xs sm:text-sm' 
                  : 'text-[8.5px] sm:text-[10px] lg:text-[10.5px] xl:text-[11px]'
              }`}
              style={{
                fontFamily: "'Cinzel', 'Poppins', -apple-system, sans-serif",
                letterSpacing: '0.22em',
                fontWeight: 600,
              }}
            >
              Bahawalpur Campus
            </span>
            <span className="h-[1px] w-2.5 sm:w-5 bg-gradient-to-l from-transparent to-amber-400/80" />
          </div>
        </div>
      )}
    </div>
  );
};
