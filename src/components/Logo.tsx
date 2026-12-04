import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'icon' | 'full';
  showSubtitle?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  variant = 'full',
  showSubtitle = true,
  className = ''
}) => {
  const sizeMap = {
    sm: { img: 'w-11 h-11', title: 'text-base sm:text-lg', sub: 'text-xs' },
    md: { img: 'w-14 h-14 sm:w-16 sm:h-16', title: 'text-xl sm:text-2xl', sub: 'text-xs sm:text-sm' },
    lg: { img: 'w-20 h-20 sm:w-24 sm:h-24', title: 'text-2xl sm:text-3xl', sub: 'text-sm sm:text-base' },
    xl: { img: 'w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44', title: 'text-3xl sm:text-4xl md:text-5xl', sub: 'text-lg sm:text-xl' }
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex items-center space-x-3 group text-left ${className}`}>
      {/* Circular Emblem Crest */}
      <div className={`relative ${currentSize.img} flex-shrink-0 transition-transform duration-300 group-hover:scale-105`}>
        <img
          src="./images/logo.svg"
          alt="Sri Konaseema Ruchulu Family Restaurant Emblem Logo"
          className="w-full h-full object-contain filter drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)]"
        />
      </div>

      {/* Typography block */}
      {variant === 'full' && (
        <div className="flex flex-col">
          <span className={`font-cinzel font-bold ${currentSize.title} tracking-wide bg-gradient-to-r from-amber-100 via-gold-400 to-amber-500 bg-clip-text text-transparent group-hover:from-white group-hover:to-gold-300 transition-all leading-tight drop-shadow-[0_2px_8px_rgba(212,175,55,0.4)]`}>
            Sri Konaseema Ruchulu
          </span>
          {showSubtitle && (
            <span className={`font-cormorant italic font-semibold ${currentSize.sub} text-copper-300 tracking-wide mt-0.5`}>
              Family Restaurant
            </span>
          )}
        </div>
      )}
    </div>
  );
};
