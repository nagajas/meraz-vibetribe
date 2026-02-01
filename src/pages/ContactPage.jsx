import React, { useState } from 'react';
import { Orbit, Scrap } from '../components/Mascots';
import CosmicButton from '../components/CosmicButton';
import GlassCard from '../components/GlassCard';
import CosmicPath from '../components/CosmicPath';
import StarField from '../components/StarField';
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper';
import { contactInfo } from '../data/siteData';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden cosmic-bg">
        <StarField density={60} />
        <CosmicPath variant="diagonal" className="opacity-40" />
        
        <div className="absolute bottom-[20%] right-[8%] hidden lg:block">
          <Orbit size="md" variant="float" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#FFD700] font-['Syncopate'] text-sm tracking-[0.3em] uppercase mb-4">
              Get In Touch
            </p>
            <h1 className="font-['Syncopate'] text-4xl md:text-6xl lg:text-7xl tracking-wider 
                           text-white mb-6 text-glow-cyan">
              CONTACT
            </h1>
            <p className="text-[#94A3B8] text-lg md:text-xl leading-relaxed">
              Have questions about Meraz? Our cosmic crew is here to help. 
              Reach out and we'll get back to you faster than light speed!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <SectionTitle title="SEND A MESSAGE" subtitle="Write To Us" align="left" />
              
              {isSubmitted ? (
                <GlassCard className="p-8 text-center">
                  <div className="text-6xl mb-6">🚀</div>
                  <h3 className="font-['Syncopate'] text-2xl text-white mb-4">MESSAGE SENT!</h3>
                  <p className="text-[#94A3B8] mb-6">
                    Thanks for reaching out! We'll get back to you within 24-48 hours.
                  </p>
                  <CosmicButton 
                    variant="ghost" 
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send Another Message
                  </CosmicButton>
                </GlassCard>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[#94A3B8] text-sm mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
                                   rounded-xl text-white placeholder-[#64748B] focus:outline-none 
                                   focus:border-[#00F0FF] focus:shadow-[0_0_15px_rgba(0,240,255,0.2)]
                                   transition-all duration-300"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-[#94A3B8] text-sm mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
                                   rounded-xl text-white placeholder-[#64748B] focus:outline-none 
                                   focus:border-[#00F0FF] focus:shadow-[0_0_15px_rgba(0,240,255,0.2)]
                                   transition-all duration-300"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[#94A3B8] text-sm mb-2">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
                                 rounded-xl text-white focus:outline-none 
                                 focus:border-[#00F0FF] focus:shadow-[0_0_15px_rgba(0,240,255,0.2)]
                                 transition-all duration-300"
                    >
                      <option value="" className="bg-[#050505]">Select a topic</option>
                      <option value="general" className="bg-[#050505]">General Inquiry</option>
                      <option value="events" className="bg-[#050505]">Event Registration</option>
                      <option value="sponsors" className="bg-[#050505]">Sponsorship</option>
                      <option value="media" className="bg-[#050505]">Media & Press</option>
                      <option value="technical" className="bg-[#050505]">Technical Support</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-[#94A3B8] text-sm mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
                                 rounded-xl text-white placeholder-[#64748B] focus:outline-none 
                                 focus:border-[#00F0FF] focus:shadow-[0_0_15px_rgba(0,240,255,0.2)]
                                 transition-all duration-300 resize-none"
                      placeholder="Tell us what's on your mind..."
                    />
                  </div>
                  
                  <CosmicButton 
                    variant="primary" 
                    size="lg" 
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Transmitting...' : 'Send Message'}
                  </CosmicButton>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <SectionTitle title="OTHER WAYS TO REACH US" subtitle="Contact Info" align="left" />
              
              <div className="space-y-6 mb-12">
                <GlassCard className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[rgba(255,215,0,0.1)] border border-[rgba(255,215,0,0.3)]
                                  flex items-center justify-center text-2xl shrink-0">
                    📍
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">Address</h4>
                    <p className="text-[#94A3B8] text-sm">{contactInfo.address}</p>
                  </div>
                </GlassCard>
                
                <GlassCard className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[rgba(0,240,255,0.1)] border border-[rgba(0,240,255,0.3)]
                                  flex items-center justify-center text-2xl shrink-0">
                    📧
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">Email</h4>
                    <a href={`mailto:${contactInfo.email}`} className="text-[#00F0FF] text-sm hover:underline">
                      {contactInfo.email}
                    </a>
                  </div>
                </GlassCard>
                
                <GlassCard className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[rgba(0,255,136,0.1)] border border-[rgba(0,255,136,0.3)]
                                  flex items-center justify-center text-2xl shrink-0">
                    📞
                  </div>
                  <div>
                    <h4 className="font-medium text-white mb-1">Phone</h4>
                    <a href={`tel:${contactInfo.phone}`} className="text-[#00FF88] text-sm hover:underline">
                      {contactInfo.phone}
                    </a>
                  </div>
                </GlassCard>
              </div>

              {/* Specific Queries */}
              <h4 className="font-['Syncopate'] text-lg text-white mb-6">SPECIFIC QUERIES</h4>
              <div className="space-y-3">
                {contactInfo.queries.map((query, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-xl 
                                              bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)]">
                    <span className="text-[#94A3B8] text-sm">{query.type}</span>
                    <a href={`mailto:${query.email}`} className="text-[#00F0FF] text-sm hover:underline">
                      {query.email}
                    </a>
                  </div>
                ))}
              </div>

              {/* Mascot */}
              <div className="mt-12 flex justify-center">
                <div className="relative">
                  <Scrap size="lg" variant="float" />
                  <div className="absolute -top-2 left-full ml-4 px-4 py-2 bg-[rgba(255,255,255,0.05)] 
                                  rounded-xl rounded-bl-none border border-[rgba(255,255,255,0.1)]
                                  text-sm text-[#94A3B8] whitespace-nowrap">
                    We're here to help! 👋
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Social Links */}
      <SectionWrapper className="cosmic-bg" showPath pathVariant="wave" pathPosition="top">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle title="FOLLOW THE JOURNEY" subtitle="Social Media" />
          
          <div className="flex flex-wrap justify-center gap-6">
            {contactInfo.socials.map((social, index) => (
              <a
                key={index}
                href={social.url}
                className="group"
              >
                <GlassCard className="w-40 h-40 flex flex-col items-center justify-center">
                  <span className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">
                    {social.name === 'Instagram' && '📸'}
                    {social.name === 'Twitter' && '𝕏'}
                    {social.name === 'LinkedIn' && '💼'}
                    {social.name === 'Discord' && '🎮'}
                  </span>
                  <h4 className="font-medium text-white text-sm mb-1">{social.name}</h4>
                  <p className="text-[#64748B] text-xs">{social.handle}</p>
                </GlassCard>
              </a>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Map Section (Placeholder) */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="FIND US" subtitle="Location" />
          
          <GlassCard className="p-4 h-80 flex items-center justify-center">
            <div className="text-center">
              <span className="text-6xl mb-4 block">🗺️</span>
              <p className="text-[#94A3B8]">Cosmic University Campus</p>
              <p className="text-[#64748B] text-sm">Bangalore, India</p>
              <CosmicButton variant="ghost" size="sm" className="mt-4">
                Open in Maps →
              </CosmicButton>
            </div>
          </GlassCard>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default ContactPage;
