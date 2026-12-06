import React from 'react';

interface EcoTriLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  hideText?: boolean;
}

export default function EcoTriLogo({ className = '', size = 'md', hideText = false }: EcoTriLogoProps) {
  const dimensions = {
    sm: { height: '40px', width: '40px', rounded: 'rounded-xl' },
    md: { height: '90px', width: '90px', rounded: 'rounded-2xl' },
    lg: { height: '140px', width: '140px', rounded: 'rounded-3xl' },
    xl: { height: '180px', width: '180px', rounded: 'rounded-3xl' }
  }[size];

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Official EcoTri Bukavu Logo */}
      <img
        src="/ecotri_logo.jpg"
        alt="Ecotri Bukavu Logo"
        className={`${dimensions.rounded} shadow-lg object-contain border border-emerald-500/20 transition-transform duration-300 hover:scale-105 bg-[#1b6b3e]`}
        style={{ width: dimensions.width, height: dimensions.height }}
        referrerPolicy="no-referrer"
      />
      
      {/* Optional Bukavu Subtitle */}
      {!hideText && (
        <div className="mt-3 text-center">
          <span className="text-xs font-black tracking-widest text-[#1e8a3b] font-sans uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-500/20">
            Bukavu Propre
          </span>
        </div>
      )}
    </div>
  );
}
