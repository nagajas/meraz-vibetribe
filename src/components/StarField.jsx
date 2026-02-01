import React, { useMemo } from 'react';

const StarField = ({ density = 100, className = '' }) => {
  const stars = useMemo(() => {
    return Array.from({ length: density }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.3,
      delay: Math.random() * 4,
      duration: Math.random() * 2 + 2
    }));
  }, [density]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Static star layer */}
      <div className="absolute inset-0 star-field opacity-40" />
      
      {/* Animated stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
            boxShadow: star.size > 1.5 ? '0 0 4px rgba(255,255,255,0.8)' : 'none'
          }}
        />
      ))}
      
      {/* Nebula clouds */}
      <div className="absolute top-[10%] left-[5%] w-96 h-96 bg-[#2d1b4e] rounded-full blur-[100px] opacity-30" />
      <div className="absolute top-[50%] right-[10%] w-80 h-80 bg-[#1b2d4e] rounded-full blur-[80px] opacity-25" />
      <div className="absolute bottom-[20%] left-[30%] w-64 h-64 bg-[#4e1b3d] rounded-full blur-[90px] opacity-20" />
    </div>
  );
};

export default StarField;
