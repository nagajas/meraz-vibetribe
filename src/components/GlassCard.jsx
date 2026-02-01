import React from 'react';

const GlassCard = ({ 
  children, 
  className = '', 
  variant = 'default',
  hover = true,
  glow = null,
  onClick = null
}) => {
  const baseStyles = `
    relative
    backdrop-blur-xl
    rounded-2xl
    transition-all duration-300
  `;

  const variants = {
    default: `
      bg-[rgba(255,255,255,0.05)]
      border border-[rgba(255,255,255,0.1)]
    `,
    strong: `
      bg-[rgba(255,255,255,0.08)]
      border border-[rgba(255,255,255,0.15)]
    `,
    subtle: `
      bg-[rgba(255,255,255,0.02)]
      border border-[rgba(255,255,255,0.05)]
    `,
    neon: `
      bg-[rgba(0,240,255,0.05)]
      border border-[#00F0FF]
      shadow-[0_0_20px_rgba(0,240,255,0.2)]
    `,
    yellow: `
      bg-[rgba(255,215,0,0.05)]
      border border-[#FFD700]
      shadow-[0_0_20px_rgba(255,215,0,0.2)]
    `
  };

  const hoverStyles = hover ? `
    hover:bg-[rgba(255,255,255,0.08)]
    hover:border-[rgba(255,255,255,0.2)]
    hover:shadow-lg
    hover:-translate-y-1
  ` : '';

  const glowStyles = glow ? `shadow-[0_0_30px_${glow}]` : '';

  const clickStyles = onClick ? 'cursor-pointer' : '';

  return (
    <div 
      className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${glowStyles} ${clickStyles} ${className}`}
      onClick={onClick}
    >
      {children}
      
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
    </div>
  );
};

export default GlassCard;
