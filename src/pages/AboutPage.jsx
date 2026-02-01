import React from 'react';
import { Orbit, Scrap } from '../components/Mascots';
import CosmicButton from '../components/CosmicButton';
import GlassCard from '../components/GlassCard';
import CosmicPath from '../components/CosmicPath';
import StarField from '../components/StarField';
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper';
import { festInfo, aboutContent } from '../data/siteData';

const AboutPage = () => {
  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden cosmic-bg">
        <StarField density={80} />
        <CosmicPath variant="diagonal" className="opacity-40" />
        
        <div className="absolute top-[20%] right-[5%] hidden lg:block">
          <Orbit size="lg" variant="float" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#FFD700] font-['Syncopate'] text-sm tracking-[0.3em] uppercase mb-4">
              Our Story
            </p>
            <h1 className="font-['Syncopate'] text-4xl md:text-6xl lg:text-7xl tracking-wider 
                           text-white mb-6 text-glow-cyan">
              ABOUT MERAZ
            </h1>
            <p className="text-[#94A3B8] text-lg md:text-xl leading-relaxed">
              {aboutContent.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <SectionTitle title="OUR MISSION" subtitle="Why We Exist" align="left" />
              <p className="text-[#94A3B8] leading-relaxed mb-6">
                {aboutContent.mission}
              </p>
              <div className="flex gap-4">
                <CosmicButton to="/events" variant="primary" size="md">
                  Explore Events
                </CosmicButton>
                <CosmicButton to="/passes" variant="ghost" size="md">
                  Get Passes
                </CosmicButton>
              </div>
            </div>
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative">
                <GlassCard className="p-8 relative z-10">
                  <div className="grid grid-cols-2 gap-6">
                    {festInfo.stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <p className="font-['Orbitron'] text-3xl text-[#00F0FF] mb-1">{stat.value}</p>
                        <p className="text-[#64748B] text-xs tracking-wider">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
                <div className="absolute -top-8 -right-8 z-20">
                  <Scrap size="sm" variant="float" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Story Section */}
      <SectionWrapper className="cosmic-bg" showPath pathVariant="wave" pathPosition="top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="THE JOURNEY" subtitle="Our Story" />
          
          <div className="max-w-3xl mx-auto">
            <p className="text-[#94A3B8] text-lg leading-relaxed text-center mb-12">
              {aboutContent.story}
            </p>
            
            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00F0FF] via-[#FFD700] to-[#FF00FF]" />
              
              {[
                { year: '2018', title: 'The Beginning', desc: 'A small departmental fest with big dreams.' },
                { year: '2020', title: 'Going Virtual', desc: 'Adapted to the digital world with online events.' },
                { year: '2022', title: 'The Comeback', desc: 'Returned bigger than ever with 5000+ participants.' },
                { year: '2024', title: 'National Recognition', desc: 'Ranked among top 10 college fests in India.' },
                { year: '2026', title: 'The Future', desc: 'Meraz promises to be our biggest edition yet.' }
              ].map((item, index) => (
                <div 
                  key={item.year}
                  className={`relative flex items-center gap-8 mb-12 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <GlassCard className="p-6 inline-block">
                      <p className="font-['Orbitron'] text-[#FFD700] text-2xl mb-2">{item.year}</p>
                      <h3 className="font-['Syncopate'] text-white text-lg mb-2">{item.title}</h3>
                      <p className="text-[#94A3B8] text-sm">{item.desc}</p>
                    </GlassCard>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 rounded-full bg-[#FFD700] shadow-[0_0_20px_#FFD700]" />
                  </div>
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Highlights Section */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="WHAT AWAITS YOU" subtitle="Highlights" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutContent.highlights.map((highlight, index) => (
              <GlassCard key={index} className="p-8 text-center group hover-lift">
                <span className="text-5xl mb-6 block group-hover:scale-110 transition-transform duration-300">
                  {highlight.icon}
                </span>
                <h3 className="font-['Syncopate'] text-white text-lg mb-4 group-hover:text-[#00F0FF] 
                               transition-colors duration-300">
                  {highlight.title}
                </h3>
                <p className="text-[#94A3B8] text-sm leading-relaxed">
                  {highlight.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Team Section */}
      <SectionWrapper className="cosmic-bg" showPath pathVariant="section" pathPosition="bottom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <SectionTitle title="THE CREW" subtitle="Meet Our Team" align="left" className="mb-0" />
            <div className="hidden md:block">
              <Orbit size="md" variant="float" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {aboutContent.team.map((member, index) => (
              <GlassCard key={index} className="p-6 text-center group">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#FFD700] 
                                flex items-center justify-center mx-auto mb-4
                                group-hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all duration-300">
                  <span className="font-['Orbitron'] text-[#050505] font-bold">{member.avatar}</span>
                </div>
                <h4 className="font-medium text-white text-sm mb-1">{member.name}</h4>
                <p className="text-[#64748B] text-xs">{member.role}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Scrap size="lg" variant="wave" />
              <Orbit size="sm" variant="float" className="absolute -top-4 -right-8" />
            </div>
          </div>
          <h2 className="font-['Syncopate'] text-3xl md:text-5xl tracking-wider text-white mb-6 text-glow-cyan">
            BE PART OF THE COSMOS
          </h2>
          <p className="text-[#94A3B8] text-lg mb-8 max-w-2xl mx-auto">
            Whether you want to compete, perform, learn, or just experience the magic, 
            Meraz has something for everyone.
          </p>
          <CosmicButton to="/signup" variant="neon" size="xl" icon="🌟">
            Join the Journey
          </CosmicButton>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default AboutPage;
