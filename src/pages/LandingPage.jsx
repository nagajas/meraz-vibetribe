import React, { useEffect, useState, useRef } from 'react';
import { Orbit, Scrap } from '../components/Mascots';
import CosmicButton from '../components/CosmicButton';
import GlassCard from '../components/GlassCard';
import CosmicPath from '../components/CosmicPath';
import StarField from '../components/StarField';
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper';
import EventCard from '../components/EventCard';
import { festInfo } from '../data/siteData';
import { events } from '../data/events';
import { sponsors } from '../data/sponsors';

const LandingPage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isHeroVisible, setIsHeroVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    setIsHeroVisible(true);
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const targetDate = new Date('2026-03-15T00:00:00');
    const updateCountdown = () => {
      const now = new Date();
      const diff = targetDate - now;
      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / (1000 * 60)) % 60),
          seconds: Math.floor((diff / 1000) % 60)
        });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden cosmic-bg">
        <StarField density={200} />
        <CosmicPath variant="hero" />

        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        {/* Mascots */}
        <div 
          className="absolute top-[15%] left-[5%] md:left-[10%] z-20 transition-transform duration-300"
          style={{ transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)` }}
        >
          <Orbit size="lg" variant="float" />
        </div>
        <div 
          className="absolute bottom-[10%] right-[5%] md:right-[10%] z-20 transition-transform duration-300"
          style={{ transform: `translate(${-mousePosition.x * 0.3}px, ${-mousePosition.y * 0.3}px)` }}
        >
          <Scrap size="md" variant="float" />
        </div>

        {/* Main Content with entrance animation */}
        <div className={`relative z-10 text-center px-4 mt-20 transition-all duration-1000 ${isHeroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-6">
            <p className="font-['Space_Grotesk'] text-[#FFD700] text-sm md:text-base tracking-[0.4em] uppercase animate-pulse
                          bg-gradient-to-r from-yellow-400/20 to-orange-400/20 px-6 py-2 rounded-full border border-yellow-500/30">
              ✨ {festInfo.dates} ✨
            </p>
          </div>
          
          <h1 className="font-['Syncopate'] text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.15em] 
                         text-white mb-4 text-glow-cyan relative">
            <span className="relative inline-block">
              MERAZ
              <span className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-transparent to-purple-500/20 blur-2xl -z-10" />
            </span>
          </h1>
          
          <p className="font-['Space_Grotesk'] text-[#94A3B8] text-lg md:text-2xl tracking-[0.3em] mb-6">
            {festInfo.tagline}
          </p>
          
          <p className="text-[#64748B] max-w-2xl mx-auto mb-12 text-lg">
            The biggest techno-cultural fest of {festInfo.year}. Three days of innovation, creativity, and cosmic adventures await.
          </p>

          {/* Countdown */}
          <div className="flex justify-center gap-4 md:gap-8 mb-12">
            {[
              { value: countdown.days, label: 'Days' },
              { value: countdown.hours, label: 'Hours' },
              { value: countdown.minutes, label: 'Minutes' },
              { value: countdown.seconds, label: 'Seconds' }
            ].map((item, index) => (
              <div key={item.label} className="text-center group">
                <GlassCard className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center mb-2 
                                      group-hover:border-[#00F0FF] group-hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all duration-300">
                  <span className="font-['Orbitron'] text-2xl md:text-4xl text-[#00F0FF] group-hover:text-[#FFD700] transition-colors">
                    {String(item.value).padStart(2, '0')}
                  </span>
                </GlassCard>
                <p className="text-[#64748B] text-xs md:text-sm tracking-wider uppercase">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CosmicButton to="/events" variant="neon" size="lg" icon="🚀">
              Explore Events
            </CosmicButton>
            <CosmicButton to="/passes" variant="secondary" size="lg" icon="🎫">
              Get Passes
            </CosmicButton>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <SectionWrapper className="cosmic-bg" showPath pathVariant="wave" pathPosition="top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#FFD700] text-sm tracking-[0.3em] uppercase mb-4">The Numbers</p>
            <h2 className="font-['Syncopate'] text-3xl md:text-4xl text-white text-glow-cyan">BY THE STARS</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {festInfo.stats.map((stat, index) => (
              <GlassCard key={index} className="p-8 text-center group hover:scale-105 transition-all duration-300
                                                hover:border-[#00F0FF] hover:shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                <div className="relative">
                  <p className="font-['Orbitron'] text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#FFD700] mb-2 
                                group-hover:from-[#FFD700] group-hover:to-[#FF00FF] transition-all duration-500">
                    {stat.value}
                  </p>
                  <div className="absolute -inset-4 bg-[#00F0FF]/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <p className="text-[#94A3B8] tracking-wider text-sm uppercase">{stat.label}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Why Join Section - NEW */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="WHY MERAZ?" subtitle="Join The Mission" />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🎯", title: "50+ Events", desc: "From hackathons to dance battles, robotics to debates - find your calling in our diverse event lineup." },
              { icon: "🏆", title: "₹15L+ Prizes", desc: "Compete for massive prize pools across all categories. Your talent deserves recognition." },
              { icon: "🤝", title: "Network", desc: "Connect with 10,000+ students from 100+ colleges. Build relationships that last a lifetime." },
              { icon: "🎤", title: "Pro Nights", desc: "Witness spectacular performances by renowned artists and bands under the cosmic sky." },
              { icon: "📚", title: "Workshops", desc: "Learn cutting-edge skills from industry experts through hands-on workshops and sessions." },
              { icon: "🚀", title: "Innovation", desc: "Showcase your innovations to industry leaders and venture capitalists looking for the next big idea." }
            ].map((item, index) => (
              <GlassCard key={index} className="p-8 group hover:border-[#FFD700] transition-all duration-300
                                                hover:shadow-[0_0_30px_rgba(255,215,0,0.2)]">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h3 className="font-['Syncopate'] text-xl text-white mb-3 group-hover:text-[#FFD700] transition-colors">{item.title}</h3>
                <p className="text-[#94A3B8] leading-relaxed">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Featured Events */}
      <SectionWrapper className="cosmic-bg relative">
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-32 h-32 border border-[#00F0FF]/20 rounded-full animate-rotate-slow" />
        <div className="absolute bottom-20 left-10 w-24 h-24 border border-[#FFD700]/20 rounded-full animate-rotate-slow" style={{ animationDirection: 'reverse' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <SectionTitle 
              title="FEATURED EVENTS" 
              subtitle="🌟 Explore" 
              align="left"
              className="mb-0"
            />
            <CosmicButton to="/events" variant="ghost" size="sm">
              View All Events →
            </CosmicButton>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.slice(0, 3).map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* About Preview */}
      <SectionWrapper className="cosmic-bg" showPath pathVariant="diagonal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle title="THE COSMIC JOURNEY" subtitle="About" align="left" />
              <p className="text-[#94A3B8] leading-relaxed mb-6">
                {festInfo.description}
              </p>
              <p className="text-[#94A3B8] leading-relaxed mb-8">
                Join thousands of innovators, artists, and dreamers as we explore the infinite 
                possibilities of human creativity and technology.
              </p>
              <CosmicButton to="/about" variant="primary" size="md">
                Learn More
              </CosmicButton>
            </div>
            <div className="relative flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00F0FF] to-[#FFD700] 
                                rounded-full blur-[100px] opacity-20" />
                <Orbit size="xl" variant="float" className="relative z-10" />
                <Scrap size="md" variant="float" className="absolute -bottom-4 -right-8 z-20" />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Sponsors Preview */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="OUR PARTNERS" subtitle="Powered By" />
          
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            {[...sponsors.title, ...sponsors.platinum].map((sponsor) => (
              <GlassCard 
                key={sponsor.id} 
                className="w-32 h-32 flex flex-col items-center justify-center group cursor-pointer"
              >
                <span 
                  className="font-['Orbitron'] text-3xl font-bold mb-2 group-hover:scale-110 transition-transform"
                  style={{ color: sponsor.color }}
                >
                  {sponsor.logo}
                </span>
                <span className="text-[#94A3B8] text-xs text-center">{sponsor.name}</span>
              </GlassCard>
            ))}
          </div>
          
          <div className="text-center">
            <CosmicButton to="/sponsors" variant="ghost" size="md">
              View All Partners
            </CosmicButton>
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper className="cosmic-bg relative overflow-hidden">
        <CosmicPath variant="wave" className="top-0 opacity-40" />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] 
                          bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Scrap size="lg" variant="wave" />
              <div className="absolute -inset-4 bg-[#FFD700]/20 blur-2xl rounded-full animate-pulse" />
            </div>
          </div>
          
          <h2 className="font-['Syncopate'] text-4xl md:text-6xl tracking-wider text-white mb-6 text-glow-cyan">
            READY TO LAUNCH?
          </h2>
          
          <p className="text-[#94A3B8] text-xl mb-4 max-w-2xl mx-auto">
            Don't miss out on the biggest techno-cultural fest of the year!
          </p>
          <p className="text-[#FFD700] text-lg mb-8 font-['Syncopate'] tracking-wider">
            📅 {festInfo.dates} • 📍 {festInfo.venue}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <CosmicButton to="/signup" variant="neon" size="xl" icon="🌟">
              Register Now
            </CosmicButton>
            <CosmicButton to="/contact" variant="ghost" size="xl">
              Contact Us
            </CosmicButton>
          </div>
          
          {/* Social Proof */}
          <div className="flex items-center justify-center gap-8 text-[#64748B]">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {['🧑', '👩', '🧔', '👨'].map((emoji, i) => (
                  <span key={i} className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center text-sm border border-[rgba(255,255,255,0.1)]">{emoji}</span>
                ))}
              </div>
              <span className="text-sm">2,500+ already registered</span>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default LandingPage;
