import React from 'react';
import { Link } from 'react-router-dom';
import { festInfo, footerLinks, contactInfo } from '../data/siteData';
import { Scrap } from './Mascots';
import CosmicPath from './CosmicPath';

const Footer = () => {
  return (
    <footer className="relative bg-[#020204] border-t border-[rgba(255,255,255,0.05)] overflow-hidden">
      {/* Cosmic Path at top */}
      <CosmicPath variant="wave" className="top-0 opacity-50" />
      
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1b2d4e] rounded-full blur-[150px] opacity-20" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#2d1b4e] rounded-full blur-[120px] opacity-15" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00F0FF] via-[#FFD700] to-[#FF00FF] 
                              flex items-center justify-center font-['Orbitron'] font-bold text-[#050505] text-xl">
                A
              </div>
              <div>
                <h3 className="font-['Syncopate'] text-xl tracking-wider text-white">MERAZ</h3>
                <p className="text-[#94A3B8] text-xs">{festInfo.year}</p>
              </div>
            </div>
            <p className="text-[#64748B] text-sm leading-relaxed mb-6">
              {festInfo.description.slice(0, 120)}...
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {contactInfo.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
                             flex items-center justify-center text-[#94A3B8] hover:text-[#00F0FF] 
                             hover:border-[#00F0FF] hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]
                             transition-all duration-300"
                  title={social.name}
                >
                  {social.name === 'Instagram' && '📸'}
                  {social.name === 'Twitter' && '𝕏'}
                  {social.name === 'LinkedIn' && '💼'}
                  {social.name === 'Discord' && '🎮'}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-['Syncopate'] text-sm tracking-wider text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-[#94A3B8] hover:text-[#00F0FF] transition-colors duration-300 text-sm
                               flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-[#FFD700] rounded-full opacity-0 group-hover:opacity-100 
                                     transition-opacity duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-['Syncopate'] text-sm tracking-wider text-white mb-6">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-[#94A3B8] hover:text-[#00F0FF] transition-colors duration-300 text-sm
                               flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-[#FFD700] rounded-full opacity-0 group-hover:opacity-100 
                                     transition-opacity duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Syncopate'] text-sm tracking-wider text-white mb-6">Contact</h4>
            <div className="space-y-4 text-sm text-[#94A3B8]">
              <p className="flex items-start gap-2">
                <span className="text-[#FFD700]">📍</span>
                {contactInfo.address}
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#FFD700]">📧</span>
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#00F0FF] transition-colors">
                  {contactInfo.email}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#FFD700]">📞</span>
                <a href={`tel:${contactInfo.phone}`} className="hover:text-[#00F0FF] transition-colors">
                  {contactInfo.phone}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Mascot Section */}
        <div className="relative flex justify-center mb-12">
          <div className="relative">
            <Scrap size="md" variant="float" />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[#94A3B8] text-xs whitespace-nowrap">
              See you at the fest! 🚀
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[rgba(255,255,255,0.05)] pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#64748B] text-sm">
              © 2026 Meraz. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-[#64748B] hover:text-[#94A3B8] text-sm transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <p className="text-[#64748B] text-sm">
              Crafted with 💜 in the Cosmos
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
