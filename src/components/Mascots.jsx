import React from 'react';

// ORBIT - The Guide (EVE-inspired, sleek and elegant)
export const Orbit = ({ 
  variant = 'float', 
  size = 'md', 
  className = '' 
}) => {
  const sizes = {
    sm: 'w-20 h-20',
    md: 'w-32 h-32',
    lg: 'w-40 h-40',
    xl: 'w-56 h-56'
  };

  const variants = {
    float: 'animate-float',
    wave: 'animate-bounce-subtle',
    static: ''
  };

  return (
    <div className={`relative ${sizes[size]} ${variants[variant]} ${className}`}>
      {/* Glow effect */}
      <div className="absolute inset-0 bg-[#00F0FF] rounded-full blur-2xl opacity-30 animate-pulse" />
      
      {/* Main body - sleek oval shape */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full">
          {/* Outer shell */}
          <div className="absolute inset-[10%] bg-gradient-to-b from-white via-[#E8F4F8] to-[#B0D4E8] 
                          rounded-[50%] shadow-[0_0_30px_rgba(0,240,255,0.5),inset_0_-10px_30px_rgba(0,0,0,0.1)]" />
          
          {/* Visor/Face area */}
          <div className="absolute top-[25%] left-[15%] right-[15%] h-[35%] 
                          bg-gradient-to-b from-[#1a1a2e] to-[#0a0a0f]
                          rounded-[50%] shadow-[inset_0_0_20px_rgba(0,240,255,0.3)]
                          border border-[rgba(0,240,255,0.3)]">
            {/* Eyes */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-[30%]">
              <div className="w-3 h-4 bg-[#00F0FF] rounded-full shadow-[0_0_15px_#00F0FF] animate-pulse" />
              <div className="w-3 h-4 bg-[#00F0FF] rounded-full shadow-[0_0_15px_#00F0FF] animate-pulse" 
                   style={{ animationDelay: '0.5s' }} />
            </div>
          </div>
          
          {/* Antenna */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-1 h-6 bg-gradient-to-t from-[#B0D4E8] to-[#00F0FF]" />
            <div className="w-3 h-3 bg-[#00F0FF] rounded-full shadow-[0_0_10px_#00F0FF] -mt-1 -ml-1" />
          </div>
          
          {/* Accent lights */}
          <div className="absolute bottom-[20%] left-[30%] w-2 h-2 bg-[#00F0FF] rounded-full shadow-[0_0_8px_#00F0FF]" />
          <div className="absolute bottom-[20%] right-[30%] w-2 h-2 bg-[#00F0FF] rounded-full shadow-[0_0_8px_#00F0FF]" />
        </div>
      </div>
    </div>
  );
};

// SCRAP - The Builder (WALL-E inspired, boxy and charming)
export const Scrap = ({ 
  variant = 'float', 
  size = 'md', 
  className = '' 
}) => {
  const sizes = {
    sm: 'w-20 h-24',
    md: 'w-28 h-32',
    lg: 'w-36 h-44',
    xl: 'w-48 h-56'
  };

  const variants = {
    float: 'animate-float-reverse',
    roll: 'animate-bounce-subtle',
    static: ''
  };

  return (
    <div className={`relative ${sizes[size]} ${variants[variant]} ${className}`}>
      {/* Glow effect */}
      <div className="absolute inset-0 bg-[#FFA500] rounded-lg blur-2xl opacity-20 animate-pulse" />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full">
          {/* Main body - boxy cube */}
          <div className="absolute top-[15%] left-[10%] right-[10%] h-[55%]
                          bg-gradient-to-b from-[#8B7355] via-[#6B5344] to-[#4A3728]
                          rounded-lg shadow-[0_0_20px_rgba(255,165,0,0.3)]
                          border border-[rgba(255,165,0,0.3)]">
            {/* Rust/wear texture lines */}
            <div className="absolute inset-2 border border-[rgba(139,115,85,0.5)] rounded" />
            <div className="absolute top-4 left-2 right-2 h-[2px] bg-[rgba(0,0,0,0.2)]" />
            <div className="absolute top-8 left-2 right-2 h-[2px] bg-[rgba(0,0,0,0.2)]" />
          </div>
          
          {/* Eye section - binocular style */}
          <div className="absolute top-[5%] left-[20%] right-[20%] h-[30%] flex justify-center gap-2">
            {/* Left eye */}
            <div className="relative w-[40%] h-full">
              <div className="absolute inset-0 bg-gradient-to-b from-[#4A4A4A] to-[#2A2A2A] rounded-full
                              border-2 border-[#5A5A5A] shadow-[inset_0_-5px_10px_rgba(0,0,0,0.5)]" />
              <div className="absolute inset-[15%] bg-gradient-to-br from-[#1a1a2e] to-black rounded-full
                              border border-[rgba(255,215,0,0.3)]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                                w-[60%] h-[60%] bg-[#FFD700] rounded-full 
                                shadow-[0_0_15px_#FFD700,0_0_30px_#FFA500]" />
              </div>
            </div>
            {/* Right eye */}
            <div className="relative w-[40%] h-full">
              <div className="absolute inset-0 bg-gradient-to-b from-[#4A4A4A] to-[#2A2A2A] rounded-full
                              border-2 border-[#5A5A5A] shadow-[inset_0_-5px_10px_rgba(0,0,0,0.5)]" />
              <div className="absolute inset-[15%] bg-gradient-to-br from-[#1a1a2e] to-black rounded-full
                              border border-[rgba(255,215,0,0.3)]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                                w-[60%] h-[60%] bg-[#FFD700] rounded-full 
                                shadow-[0_0_15px_#FFD700,0_0_30px_#FFA500]" />
              </div>
            </div>
          </div>
          
          {/* Treads/wheels */}
          <div className="absolute bottom-0 left-[5%] right-[5%] h-[25%] flex justify-between">
            <div className="w-[35%] h-full bg-gradient-to-b from-[#3A3A3A] to-[#1A1A1A] 
                            rounded-b-lg border-t-2 border-[#4A4A4A]">
              <div className="h-full flex flex-col justify-evenly px-1">
                <div className="h-1 bg-[#2A2A2A] rounded" />
                <div className="h-1 bg-[#2A2A2A] rounded" />
                <div className="h-1 bg-[#2A2A2A] rounded" />
              </div>
            </div>
            <div className="w-[35%] h-full bg-gradient-to-b from-[#3A3A3A] to-[#1A1A1A] 
                            rounded-b-lg border-t-2 border-[#4A4A4A]">
              <div className="h-full flex flex-col justify-evenly px-1">
                <div className="h-1 bg-[#2A2A2A] rounded" />
                <div className="h-1 bg-[#2A2A2A] rounded" />
                <div className="h-1 bg-[#2A2A2A] rounded" />
              </div>
            </div>
          </div>
          
          {/* Small details - bolts */}
          <div className="absolute top-[35%] left-[15%] w-2 h-2 bg-[#5A5A5A] rounded-full 
                          shadow-[inset_1px_1px_2px_rgba(255,255,255,0.3)]" />
          <div className="absolute top-[35%] right-[15%] w-2 h-2 bg-[#5A5A5A] rounded-full 
                          shadow-[inset_1px_1px_2px_rgba(255,255,255,0.3)]" />
        </div>
      </div>
    </div>
  );
};

// Combined export for convenience
const Mascots = { Orbit, Scrap };
export default Mascots;
