import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <svg 
      viewBox="0 0 512 512" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <defs>
        <linearGradient id="logoGradient" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#4db34d" />
          <stop offset="50%" stopColor="#3ca7d3" />
          <stop offset="100%" stopColor="#3b71b5" />
        </linearGradient>
      </defs>
      
      {/* The main 'M' structure with the 'X' interior geometry */}
      <path 
        d="M20 460 L185 40 L256 160 L327 40 L492 460 L410 460 L335 300 L256 420 L177 300 L102 460 Z" 
        fill="url(#logoGradient)" 
      />
      
      {/* The central 'X' intersection refinement */}
      <path 
        d="M256 160 L327 40 L380 40 L256 260 L132 40 L185 40 Z" 
        fill="url(#logoGradient)" 
      />
      
      {/* The specific blue central triangle at the base gap */}
      <path 
        d="M256 420 L300 485 L212 485 Z" 
        fill="#3b71b5" 
      />
      
      {/* Silhouette adjustment for the inner X shape legs */}
      <path 
        d="M256 240 L360 460 L280 460 L256 410 L232 460 L152 460 Z" 
        fill="url(#logoGradient)"
      />
    </svg>
  );
};

export default Logo;