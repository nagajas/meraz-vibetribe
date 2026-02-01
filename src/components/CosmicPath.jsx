import React from 'react';

const CosmicPath = ({ variant = 'hero', className = '' }) => {
  const paths = {
    hero: (
      <svg 
        className={`absolute bottom-0 left-0 w-full h-[60vh] pointer-events-none z-0 ${className}`}
        viewBox="0 0 1440 600" 
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#FFA500" />
            <stop offset="100%" stopColor="#FFD700" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path 
          className="path-glow"
          d="M720,600 C720,500 720,400 720,350 C720,250 500,200 400,250 C300,300 200,200 100,200 C0,200 -50,150 -100,100"
          style={{ stroke: 'url(#pathGradient)' }}
        />
        <path 
          className="path-glow"
          d="M720,600 C720,500 720,400 720,350 C720,250 940,200 1040,250 C1140,300 1240,200 1340,200 C1440,200 1490,150 1540,100"
          style={{ stroke: 'url(#pathGradient)', animationDelay: '0.5s' }}
        />
        {/* Particles along the path */}
        <circle cx="720" cy="350" r="6" fill="#FFD700" className="animate-pulse" />
        <circle cx="500" cy="220" r="4" fill="#FFA500" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
        <circle cx="940" cy="220" r="4" fill="#FFA500" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
      </svg>
    ),
    
    wave: (
      <svg 
        className={`absolute w-full h-40 pointer-events-none ${className}`}
        viewBox="0 0 1440 160" 
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path 
          className="path-glow-instant"
          d="M0,80 C240,140 480,20 720,80 C960,140 1200,20 1440,80"
          style={{ stroke: 'url(#waveGradient)' }}
        />
      </svg>
    ),
    
    vertical: (
      <svg 
        className={`absolute h-full w-20 pointer-events-none ${className}`}
        viewBox="0 0 80 800" 
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="verticalGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0" />
            <stop offset="30%" stopColor="#FFD700" />
            <stop offset="70%" stopColor="#FFA500" />
            <stop offset="100%" stopColor="#FFA500" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path 
          className="path-glow-instant"
          d="M40,0 C40,200 60,300 40,400 C20,500 60,600 40,800"
          style={{ stroke: 'url(#verticalGradient)' }}
        />
      </svg>
    ),
    
    section: (
      <svg 
        className={`absolute w-full h-32 pointer-events-none ${className}`}
        viewBox="0 0 1440 128" 
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="sectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#FFA500" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path 
          className="path-glow-instant"
          d="M0,64 Q360,20 720,64 T1440,64"
          style={{ stroke: 'url(#sectionGradient)' }}
        />
      </svg>
    ),
    
    diagonal: (
      <svg 
        className={`absolute w-full h-full pointer-events-none ${className}`}
        viewBox="0 0 1440 900" 
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="diagonalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFA500" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path 
          className="path-glow-instant"
          d="M-100,900 C200,700 400,600 700,450 C1000,300 1200,200 1540,0"
          style={{ stroke: 'url(#diagonalGradient)' }}
        />
      </svg>
    )
  };

  return paths[variant] || paths.wave;
};

export default CosmicPath;
