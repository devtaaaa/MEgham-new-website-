import React, { useState, useEffect } from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'auto';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  align?: 'start' | 'center';
  inline?: boolean;
  className?: string;
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  size = 'md',
  align = 'start',
  inline = false,
  className = '',
  showTagline = true,
}) => {
  const isLight = variant !== 'dark';
  const logoSrc = isLight
    ? '/images/brand/logo-light.png'
    : '/images/brand/logo-dark.png';

  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [logoSrc]);

  const imgSizes = {
    sm: 'h-6 sm:h-7',
    md: 'h-7 sm:h-9',
    lg: 'h-11 sm:h-14',
    xl: 'h-14 sm:h-16',
  };

  const titleSizes = {
    sm: 'text-lg sm:text-xl',
    md: 'text-xl sm:text-2xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-4xl',
  };

  const tagSizes = {
    sm: 'text-[7.5px] sm:text-[8.5px]',
    md: 'text-[8.5px] sm:text-[9.5px]',
    lg: 'text-[9.5px] sm:text-[11px]',
    xl: 'text-[11px] sm:text-xs',
  };

  if (inline) {
    return (
      <span className={`inline-flex items-center align-baseline mx-0.5 select-none ${className}`}>
        {!imageError ? (
          <img
            src={logoSrc}
            alt="Megham"
            className="h-[1.35em] w-auto object-contain inline-block -mb-[0.18em] select-none"
            onError={() => setImageError(true)}
          />
        ) : (
          <span
            className={`font-serif italic font-bold tracking-wide ${
              isLight ? 'text-cream' : 'text-espresso'
            }`}
          >
            Megham
          </span>
        )}
      </span>
    );
  }

  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`inline-flex flex-col ${alignClass} leading-none select-none ${className}`}>
      {!imageError ? (
        <img
          src={logoSrc}
          alt="Megham — The Rooftop Restaurant & Café"
          className={`${imgSizes[size]} w-auto object-contain select-none transition-opacity duration-300`}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex items-center gap-1.5">
          <span
            className={`font-serif font-bold ${titleSizes[size]} tracking-[0.2em] uppercase transition-colors ${
              isLight ? 'text-cream group-hover:text-gold' : 'text-espresso group-hover:text-caramel'
            }`}
          >
            MEGHAM
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold shadow-gold-glow animate-pulse" />
        </div>
      )}

      {showTagline && (
        <span
          className={`font-sans uppercase font-medium mt-1 ${tagSizes[size]} tracking-[0.22em] transition-colors whitespace-nowrap ${
            isLight ? 'text-warm-beige/85' : 'text-chocolate/80'
          }`}
        >
          The Rooftop Restaurant &amp; Café
        </span>
      )}
    </div>
  );
};
