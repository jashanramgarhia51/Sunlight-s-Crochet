import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "h-10 w-10" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      {/* Sparkles */}
      <path d="M15 25 Q 18 25 18 22 Q 18 25 21 25 Q 18 25 18 28 Q 18 25 15 25 Z" fill="currentColor" stroke="none" />
      <path d="M80 30 Q 82 30 82 28 Q 82 30 84 30 Q 82 30 82 32 Q 82 30 80 30 Z" fill="currentColor" stroke="none" />
      <path d="M85 70 Q 87 70 87 68 Q 87 70 89 70 Q 87 70 87 72 Q 87 70 85 70 Z" fill="currentColor" stroke="none" />
      
      {/* Decorative Leaves/Flowers */}
      <path d="M25 60 C 15 50, 10 35, 10 35 C 10 35, 25 40, 35 50" />
      <path d="M75 60 C 85 50, 90 35, 90 35 C 90 35, 75 40, 65 50" />
      <path d="M30 80 C 20 85, 15 95, 15 95 C 15 95, 25 90, 35 85" />
      <path d="M70 80 C 80 85, 85 95, 85 95 C 85 95, 75 90, 65 85" />
      
      <path d="M40 85 C 40 90, 38 95, 38 95 C 38 95, 45 92, 45 88" />
      <path d="M60 85 C 60 90, 62 95, 62 95 C 62 95, 55 92, 55 88" />

      {/* Knitting Needles */}
      <line x1="20" y1="20" x2="60" y2="85" strokeWidth="3" />
      <circle cx="20" cy="20" r="3" fill="currentColor" stroke="none"/>
      
      <line x1="35" y1="15" x2="45" y2="85" strokeWidth="3" />
      <circle cx="35" cy="15" r="3" fill="currentColor" stroke="none"/>

      {/* Yarn Ball main circle */}
      <circle cx="50" cy="55" r="24" strokeWidth="3" fill="#FFF0F3" />
      
      {/* Yarn texture lines inside the ball */}
      {/* Diagonal set 1 */}
      <path d="M30 45 C 40 40, 60 45, 72 50" strokeWidth="2" />
      <path d="M28 55 C 38 48, 55 50, 74 60" strokeWidth="2" />
      <path d="M32 65 C 45 58, 60 60, 70 68" strokeWidth="2" />
      
      {/* Vertical-ish set */}
      <path d="M40 33 C 45 45, 42 65, 38 75" strokeWidth="2" />
      <path d="M50 31 C 55 45, 52 65, 48 78" strokeWidth="2" />
      <path d="M60 33 C 65 45, 62 65, 58 75" strokeWidth="2" />

      {/* Diagonal set 2 */}
      <path d="M65 35 C 55 45, 45 60, 48 78" strokeWidth="2" />
    </svg>
  );
};
