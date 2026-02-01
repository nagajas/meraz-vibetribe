import React from 'react';
import GlassCard from './GlassCard';

const SponsorCard = ({ sponsor, size = 'md' }) => {
  const sizes = {
    lg: 'w-48 h-48',
    md: 'w-36 h-36',
    sm: 'w-28 h-28',
    xs: 'w-20 h-20'
  };

  const logoSizes = {
    lg: 'text-4xl',
    md: 'text-3xl',
    sm: 'text-2xl',
    xs: 'text-xl'
  };

  const nameSizes = {
    lg: 'text-sm',
    md: 'text-xs',
    sm: 'text-[10px]',
    xs: 'text-[8px]'
  };

  return (
    <GlassCard 
      className={`${sizes[size]} flex flex-col items-center justify-center p-4 group cursor-pointer`}
      hover={true}
    >
      <div 
        className={`${logoSizes[size]} font-['Orbitron'] font-bold mb-2 transition-all duration-300
                    group-hover:scale-110`}
        style={{ color: sponsor.color }}
      >
        {sponsor.logo}
      </div>
      <p className={`${nameSizes[size]} text-[#94A3B8] text-center font-medium tracking-wider
                     group-hover:text-white transition-colors duration-300`}>
        {sponsor.name}
      </p>
      {sponsor.tagline && size !== 'xs' && (
        <p className="text-[8px] text-[#64748B] text-center mt-1 opacity-0 group-hover:opacity-100 
                      transition-opacity duration-300">
          {sponsor.tagline}
        </p>
      )}
      
      <div 
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300
                   pointer-events-none"
        style={{ 
          boxShadow: `0 0 30px ${sponsor.color}30, inset 0 0 20px ${sponsor.color}10`
        }}
      />
    </GlassCard>
  );
};

export const SponsorTier = ({ title, sponsors, size = 'md', tierColor = '#FFD700' }) => {
  return (
    <div className="mb-16">
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="h-px flex-1 max-w-32 bg-gradient-to-r from-transparent to-[rgba(255,255,255,0.2)]" />
        <h3 
          className="font-['Syncopate'] text-lg tracking-wider"
          style={{ color: tierColor }}
        >
          {title}
        </h3>
        <div className="h-px flex-1 max-w-32 bg-gradient-to-l from-transparent to-[rgba(255,255,255,0.2)]" />
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        {sponsors.map((sponsor) => (
          <SponsorCard key={sponsor.id} sponsor={sponsor} size={size} />
        ))}
      </div>
    </div>
  );
};

export default SponsorCard;
