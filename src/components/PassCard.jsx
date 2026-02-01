import React from 'react';
import GlassCard from './GlassCard';
import CosmicButton from './CosmicButton';

const PassCard = ({ pass }) => {
  return (
    <div className="relative">
      {pass.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <div className="px-4 py-1 bg-gradient-to-r from-[#FFD700] to-[#FFA500] 
                          rounded-full text-[#050505] text-xs font-bold tracking-wider
                          shadow-[0_0_20px_rgba(255,215,0,0.5)]">
            MOST POPULAR
          </div>
        </div>
      )}
      
      <GlassCard 
        variant={pass.popular ? 'yellow' : 'default'}
        className={`relative overflow-hidden transition-all duration-500 ${
          pass.popular ? 'scale-105 z-10' : 'hover:scale-102'
        }`}
      >
        <div className="p-8">
          <div className="text-center mb-8">
            <span className="text-5xl mb-4 block">{pass.icon}</span>
            <h3 
              className="font-['Syncopate'] text-2xl tracking-wider mb-2"
              style={{ color: pass.color }}
            >
              {pass.name}
            </h3>
            <p className="text-[#94A3B8] text-sm">{pass.subtitle}</p>
          </div>

          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-[#64748B] line-through text-lg">₹{pass.originalPrice}</span>
              <span className="bg-[#00FF88] text-[#050505] text-xs px-2 py-0.5 rounded-full font-bold">
                {Math.round((1 - pass.price / pass.originalPrice) * 100)}% OFF
              </span>
            </div>
            <div className="flex items-baseline justify-center">
              <span className="text-[#94A3B8] text-xl">₹</span>
              <span className="text-5xl font-bold text-white">{pass.price}</span>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-xs text-[#64748B] uppercase tracking-wider mb-4">What's Included</p>
            <ul className="space-y-3">
              {pass.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-sm">
                  <span className="text-[#00FF88] mt-0.5">✓</span>
                  <span className="text-[#F8FAFC]">{feature}</span>
                </li>
              ))}
              {pass.notIncluded.map((feature, index) => (
                <li key={`not-${index}`} className="flex items-start gap-3 text-sm opacity-50">
                  <span className="text-[#FF4444] mt-0.5">✗</span>
                  <span className="text-[#94A3B8] line-through">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <CosmicButton 
            variant={pass.popular ? 'neon' : 'primary'} 
            size="lg" 
            className="w-full"
          >
            Get {pass.name} Pass
          </CosmicButton>
        </div>

        <div 
          className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[80px] opacity-20 pointer-events-none"
          style={{ backgroundColor: pass.color }}
        />
        <div 
          className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-[60px] opacity-15 pointer-events-none"
          style={{ backgroundColor: pass.color }}
        />
      </GlassCard>
    </div>
  );
};

export const AddOnCard = ({ addon }) => {
  return (
    <GlassCard className="p-4 flex items-center justify-between">
      <div>
        <h4 className="text-white font-medium mb-1">{addon.name}</h4>
        <p className="text-[#94A3B8] text-sm">{addon.description}</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-[#FFD700] font-bold">+₹{addon.price}</span>
        <button className="w-6 h-6 rounded-full border border-[rgba(255,255,255,0.2)] 
                           text-[#94A3B8] hover:border-[#00F0FF] hover:text-[#00F0FF]
                           transition-colors duration-300 text-sm">
          +
        </button>
      </div>
    </GlassCard>
  );
};

export default PassCard;
