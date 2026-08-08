'use client';

import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const dimensions = {
    sm: { icon: 'w-7 h-7', text: 'text-base', subText: 'text-[10px]' },
    md: { icon: 'w-9 h-9', text: 'text-lg', subText: 'text-xs' },
    lg: { icon: 'w-12 h-12', text: 'text-2xl', subText: 'text-sm' },
  }[size];

  return (
    <div className={`flex items-center gap-2.5 group cursor-pointer select-none ${className}`}>
      {/* Animated Glowing Pin Icon Container */}
      <div className={`relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] via-[#6D28D9] to-[#050507] p-0.5 shadow-[0_0_20px_rgba(139,92,246,0.4)] group-hover:shadow-[0_0_30px_rgba(139,92,246,0.7)] transition-all duration-300 ${dimensions.icon}`}>
        <div className="w-full h-full bg-[#050507] rounded-[10px] flex items-center justify-center relative overflow-hidden">
          {/* Subtle inner grid glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.25)_0,transparent_70%)]" />

          {/* Futuristic AI + Location Pin SVG */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-3/5 h-3/5 text-[#A78BFA] transition-transform duration-300 group-hover:scale-110"
          >
            {/* Pin outline */}
            <path
              d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Center AI Diamond Core */}
            <path
              d="M12 6L14 9L12 12L10 9L12 6Z"
              fill="url(#logo_grad)"
              className="animate-pulse"
            />
            {/* Glowing Orbit Rings */}
            <circle cx="12" cy="9" r="5" stroke="#8B5CF6" strokeWidth="0.8" strokeDasharray="2 2" />
            <defs>
              <linearGradient id="logo_grad" x1="10" y1="6" x2="14" y2="12" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A78BFA" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <span className={`font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-100 to-purple-400 ${dimensions.text}`}>
          AI CLIENT <span className="text-[#A78BFA]">FINDER</span>
        </span>
        <span className={`text-[#9696A6] font-medium tracking-wide ${dimensions.subText}`}>
          Web Opportunity Engine
        </span>
      </div>
    </div>
  );
};
