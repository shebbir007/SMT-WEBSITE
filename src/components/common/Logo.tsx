import React from 'react';

interface LogoProps {
  variant?: 'full' | 'compact' | 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showTagline?: boolean;
  imageSrc?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
  showTagline = true,
  imageSrc,
}) => {
  // Size configurations
  const globeSizes = {
    sm: 'w-9 h-9 sm:w-10 sm:h-10',
    md: 'w-11 h-11 sm:w-13 sm:h-13',
    lg: 'w-14 h-14 sm:w-16 sm:h-16',
    xl: 'w-16 h-16 sm:w-20 sm:h-20',
  };

  const titleSizes = {
    sm: 'text-xs sm:text-sm',
    md: 'text-sm sm:text-base md:text-lg',
    lg: 'text-base sm:text-lg md:text-xl',
    xl: 'text-xl sm:text-2xl md:text-3xl',
  };

  const taglineSizes = {
    sm: 'text-[9px] sm:text-[10px]',
    md: 'text-[10px] sm:text-xs',
    lg: 'text-xs sm:text-sm',
    xl: 'text-sm sm:text-base',
  };

  const textColor = variant === 'light' 
    ? 'text-white' 
    : 'text-[#061E58]';

  const taglineColor = variant === 'light' 
    ? 'text-slate-200' 
    : 'text-slate-700';

  const dividerColor = variant === 'light' 
    ? 'bg-emerald-400' 
    : 'bg-[#10A854]';

  const dotColor = variant === 'light' 
    ? 'bg-emerald-400' 
    : 'bg-[#10A854]';

  // If a full custom logo image path is supplied (such as regenerated images)
  if (imageSrc) {
    const containerHeights = {
      sm: 'h-8 sm:h-9',
      md: 'h-10 sm:h-12',
      lg: 'h-16 sm:h-20',
      xl: 'h-20 sm:h-24',
    };

    return (
      <div className={`flex items-center justify-center select-none ${containerHeights[size]} ${className}`}>
        <img 
          src={imageSrc} 
          alt="Sea Millenium Trade (M) Sdn Bhd Logo" 
          className="h-full w-auto max-w-full object-contain filter drop-shadow-sm"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Fallback to SVG if image loading fails
            (e.target as HTMLElement).src = '/smt_logo.svg';
          }}
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Globe Icon Symbol */}
      <div className={`relative shrink-0 flex items-center justify-center ${globeSizes[size]}`}>
        <img 
          src="/smt_globe.svg" 
          alt="Sea Millenium Trade SMT Globe Emblem" 
          className="w-full h-full object-contain filter drop-shadow-sm"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Typography Stack */}
      <div className="flex flex-col justify-center">
        {/* Title Line 1 & 2 */}
        <div className={`font-extrabold tracking-wider leading-[1.05] uppercase ${titleSizes[size]} ${textColor}`} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          <div>SEA MILLENIUM</div>
          <div>TRADE (M) SDN BHD</div>
        </div>

        {/* Green Accent Divider */}
        {showTagline && (
          <>
            <div className="relative my-1 w-full flex items-center justify-center">
              <div className={`w-full h-[2px] ${dividerColor} opacity-90 rounded-full`} />
              <div className={`absolute w-1.5 h-1.5 rounded-full ${dotColor}`} />
            </div>

            {/* Subtitle Tagline */}
            <div className={`font-bold tracking-tight ${taglineSizes[size]} ${taglineColor}`}>
              Your Global FMCG Partner Since 2001
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Logo;
