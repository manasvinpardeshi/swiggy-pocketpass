import React from 'react';

interface SwiggyLogoProps {
  variant?: 'orange' | 'white';
  size?: 'sm' | 'md' | 'lg';
}

export const SwiggyLogo: React.FC<SwiggyLogoProps> = ({ variant = 'orange', size = 'md' }) => {
  const dimensions =
    size === 'sm' ? 'h-8 w-8 rounded-xl' : size === 'lg' ? 'h-11 w-11 rounded-2xl' : 'h-9 w-9 rounded-[11px]';

  const bg = variant === 'orange' ? '#FF5200' : '#FFFFFF';
  const pinColor = variant === 'orange' ? '#FFFFFF' : '#FF5200';
  const sStroke = variant === 'orange' ? '#FF5200' : '#FFFFFF';

  return (
    <div
      className={`${dimensions} inline-flex shrink-0 items-center justify-center shadow-sm transition-transform duration-200 hover:scale-105`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" fill="none" className="h-[72%] w-[72%]">
        <path
          d="M18 3C11.373 3 6 8.215 6 14.65C6 22.84 18 33 18 33C18 33 30 22.84 30 14.65C30 8.215 24.627 3 18 3Z"
          fill={pinColor}
        />
        <path
          d="M21.4 10.6C20.5 9.8 19.2 9.4 17.7 9.5C15.5 9.6 13.8 10.9 13.8 12.6C13.8 14.5 15.6 15.1 17.8 15.6C20.1 16.1 22.2 16.7 22.2 19C22.2 21.1 20.3 22.6 17.8 22.6C16.1 22.6 14.5 22 13.6 21"
          stroke={sStroke}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
