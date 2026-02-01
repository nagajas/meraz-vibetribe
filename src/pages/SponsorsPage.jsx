import React from 'react';
import { Orbit, Scrap } from '../components/Mascots';
import CosmicButton from '../components/CosmicButton';
import GlassCard from '../components/GlassCard';
import CosmicPath from '../components/CosmicPath';
import StarField from '../components/StarField';
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper';
import { SponsorTier } from '../components/SponsorCard';
import { sponsors, mediaPartners } from '../data/sponsors';

const SponsorsPage = () => {
  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden cosmic-bg">
        <StarField density={60} />
        <CosmicPath variant="diagonal" className="opacity-40" />
        
        <div className="absolute top-[25%] right-[8%] hidden lg:block">
          <Orbit size="md" variant="float" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#FFD700] font-['Syncopate'] text-sm tracking-[0.3em] uppercase mb-4">
              Our Partners
            </p>
            <h1 className="font-['Syncopate'] text-4xl md:text-6xl lg:text-7xl tracking-wider 
                           text-white mb-6 text-glow-cyan">
              SPONSORS
            </h1>
            <p className="text-[#94A3B8] text-lg md:text-xl leading-relaxed">
              Meraz is powered by visionary partners who believe in fostering 
              innovation and creativity. Meet the cosmic crew behind our fest.
            </p>
          </div>
        </div>
      </section>

      {/* Title Sponsor */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#FFD700] font-['Syncopate'] text-sm tracking-[0.3em] uppercase mb-4">
              Presented By
            </p>
            <h2 className="font-['Syncopate'] text-3xl md:text-4xl tracking-wider text-white">
              TITLE SPONSOR
            </h2>
          </div>
          
          <div className="flex justify-center">
            {sponsors.title.map((sponsor) => (
              <GlassCard 
                key={sponsor.id} 
                variant="yellow"
                className="w-72 h-72 flex flex-col items-center justify-center group cursor-pointer"
              >
                <span className="font-['Orbitron'] text-7xl font-bold text-[#FFD700] mb-4
                                 group-hover:scale-110 transition-transform duration-300
                                 drop-shadow-[0_0_30px_rgba(255,215,0,0.5)]">
                  {sponsor.logo}
                </span>
                <h3 className="font-['Syncopate'] text-2xl text-white mb-2">{sponsor.name}</h3>
                <p className="text-[#94A3B8] text-sm">{sponsor.tagline}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Other Sponsors */}
      <SectionWrapper className="cosmic-bg" showPath pathVariant="wave" pathPosition="top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SponsorTier 
            title="PLATINUM PARTNERS" 
            sponsors={sponsors.platinum} 
            size="lg" 
            tierColor="#E5E4E2"
          />
          
          <SponsorTier 
            title="GOLD PARTNERS" 
            sponsors={sponsors.gold} 
            size="md" 
            tierColor="#FFD700"
          />
          
          <SponsorTier 
            title="SILVER PARTNERS" 
            sponsors={sponsors.silver} 
            size="sm" 
            tierColor="#C0C0C0"
          />
          
          <SponsorTier 
            title="COMMUNITY PARTNERS" 
            sponsors={sponsors.community} 
            size="xs" 
            tierColor="#00F0FF"
          />
        </div>
      </SectionWrapper>

      {/* Media Partners */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="MEDIA PARTNERS" subtitle="In The News" />
          
          <div className="flex flex-wrap justify-center gap-8">
            {mediaPartners.map((partner) => (
              <GlassCard 
                key={partner.id} 
                className="w-32 h-32 flex flex-col items-center justify-center group cursor-pointer"
              >
                <span className="font-['Orbitron'] text-2xl font-bold text-[#94A3B8] mb-2
                                 group-hover:text-white transition-colors duration-300">
                  {partner.logo}
                </span>
                <span className="text-[#64748B] text-xs text-center">{partner.name}</span>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Become a Sponsor */}
      <SectionWrapper className="cosmic-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle title="BECOME A PARTNER" subtitle="Join Us" align="left" />
              <p className="text-[#94A3B8] leading-relaxed mb-6">
                Partner with Meraz and connect with thousands of talented students, 
                innovators, and future industry leaders. Our sponsorship packages offer 
                unparalleled brand visibility and engagement opportunities.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  'Brand visibility to 10,000+ participants',
                  'Dedicated booth space at the venue',
                  'Speaking opportunities at events',
                  'Direct recruitment access',
                  'Social media promotion',
                  'Logo placement on all materials'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-[#FFD700]">✦</span>
                    <span className="text-[#F8FAFC] text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
              <CosmicButton to="/contact" variant="secondary" size="lg">
                Get Sponsorship Deck
              </CosmicButton>
            </div>
            
            <div className="relative flex justify-center">
              <GlassCard className="p-8">
                <h3 className="font-['Syncopate'] text-xl text-white mb-6 text-center">
                  SPONSORSHIP TIERS
                </h3>
                <div className="space-y-4">
                  {[
                    { tier: 'Title', price: '₹10,00,000+', color: '#FFD700' },
                    { tier: 'Platinum', price: '₹5,00,000+', color: '#E5E4E2' },
                    { tier: 'Gold', price: '₹2,50,000+', color: '#FFD700' },
                    { tier: 'Silver', price: '₹1,00,000+', color: '#C0C0C0' },
                    { tier: 'Community', price: 'In-Kind', color: '#00F0FF' }
                  ].map((item) => (
                    <div 
                      key={item.tier}
                      className="flex items-center justify-between p-4 rounded-xl bg-[rgba(255,255,255,0.03)]"
                    >
                      <span style={{ color: item.color }} className="font-medium">{item.tier}</span>
                      <span className="text-[#94A3B8] text-sm">{item.price}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
              <div className="absolute -bottom-8 -right-8">
                <Scrap size="sm" variant="float" />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper className="bg-[#020204]" showPath pathVariant="section" pathPosition="bottom">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="WHAT PARTNERS SAY" subtitle="Testimonials" />
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: "Partnering with Meraz was one of our best decisions. The quality of talent we found was exceptional.",
                author: "Sarah Chen",
                role: "HR Director, Nebula Tech",
                logo: "NT"
              },
              {
                quote: "The engagement and visibility we received was far beyond expectations. A truly cosmic experience!",
                author: "Raj Malhotra",
                role: "Marketing Head, Quantum Labs",
                logo: "QL"
              }
            ].map((testimonial, index) => (
              <GlassCard key={index} className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#FFD700]
                                  flex items-center justify-center font-['Orbitron'] text-[#050505] font-bold">
                    {testimonial.logo}
                  </div>
                  <div>
                    <p className="text-white font-medium">{testimonial.author}</p>
                    <p className="text-[#64748B] text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-[#94A3B8] italic">"{testimonial.quote}"</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <SectionWrapper className="cosmic-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Orbit size="lg" variant="wave" className="mx-auto mb-8" />
          <h2 className="font-['Syncopate'] text-3xl md:text-5xl tracking-wider text-white mb-6 text-glow-cyan">
            LET'S CREATE MAGIC TOGETHER
          </h2>
          <p className="text-[#94A3B8] text-lg mb-8 max-w-2xl mx-auto">
            Ready to be part of something cosmic? Reach out to our sponsorship team 
            and let's discuss how we can collaborate.
          </p>
          <CosmicButton to="/contact" variant="neon" size="xl" icon="📧">
            Contact Us
          </CosmicButton>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default SponsorsPage;
