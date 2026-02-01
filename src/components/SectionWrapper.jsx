import React from 'react';
import CosmicPath from './CosmicPath';

const SectionWrapper = ({ 
  children, 
  className = '', 
  showPath = false,
  pathVariant = 'wave',
  pathPosition = 'bottom',
  id = ''
}) => {
  // Check if custom padding is provided via className
  const hasCustomPadding = className.includes('py-') || className.includes('!py-');
  const defaultPadding = hasCustomPadding ? '' : 'py-20 md:py-32';
  
  return (
    <section 
      id={id}
      className={`relative overflow-hidden ${defaultPadding} ${className}`}
    >
      {/* Optional Cosmic Path */}
      {showPath && (
        <CosmicPath 
          variant={pathVariant} 
          className={`${pathPosition === 'top' ? 'top-0' : 'bottom-0'} opacity-60`}
        />
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
};

export const SectionTitle = ({ 
  title, 
  subtitle, 
  align = 'center',
  className = '' 
}) => {
  const alignments = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  return (
    <div className={`mb-16 ${alignments[align]} ${className}`}>
      {subtitle && (
        <p className="text-[#FFD700] font-['Syncopate'] text-sm tracking-[0.3em] uppercase mb-4">
          {subtitle}
        </p>
      )}
      <h2 className="font-['Syncopate'] text-3xl md:text-5xl tracking-wider text-white text-glow-cyan">
        {title}
      </h2>
      <div className={`mt-6 ${align === 'center' ? 'mx-auto' : ''} w-24 h-1 bg-gradient-to-r from-[#00F0FF] via-[#FFD700] to-[#FF00FF] rounded-full`} />
    </div>
  );
};

export default SectionWrapper;
