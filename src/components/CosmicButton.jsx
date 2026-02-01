import React from 'react';
import { Link } from 'react-router-dom';

const CosmicButton = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  to, 
  onClick, 
  className = '',
  disabled = false,
  icon = null
}) => {
  const baseStyles = `
    relative inline-flex items-center justify-center gap-2
    font-['Syncopate'] font-bold uppercase tracking-wider
    rounded-full cursor-pointer
    transition-all duration-300 ease-out
    disabled:opacity-50 disabled:cursor-not-allowed
    overflow-hidden
  `;

  const variants = {
    primary: `
      bg-[rgba(255,255,255,0.05)] 
      border border-[rgba(255,255,255,0.2)]
      text-[#00F0FF]
      backdrop-blur-xl
      hover:bg-[#00F0FF] hover:text-[#050505]
      hover:shadow-[0_0_30px_#00F0FF]
      active:scale-95
    `,
    secondary: `
      bg-transparent
      border-2 border-[#FFD700]
      text-[#FFD700]
      hover:bg-[#FFD700] hover:text-[#050505]
      hover:shadow-[0_0_30px_#FFD700]
      active:scale-95
    `,
    ghost: `
      bg-transparent
      border border-[rgba(255,255,255,0.1)]
      text-[#F8FAFC]
      hover:border-[#00F0FF] hover:text-[#00F0FF]
      hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]
      active:scale-95
    `,
    neon: `
      bg-gradient-to-r from-[#00F0FF] via-[#FFD700] to-[#FF00FF]
      text-[#050505]
      shadow-[0_0_20px_rgba(0,240,255,0.5)]
      hover:shadow-[0_0_40px_rgba(255,215,0,0.5)]
      hover:scale-105
      active:scale-95
    `
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
    xl: 'px-10 py-5 text-lg'
  };

  const buttonClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {icon && <span className="text-lg">{icon}</span>}
      {children}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
                       -translate-x-full hover:translate-x-full transition-transform duration-700" />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={buttonClass}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} disabled={disabled} className={buttonClass}>
      {content}
    </button>
  );
};

export default CosmicButton;
