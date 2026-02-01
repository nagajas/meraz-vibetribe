import React, { useState } from 'react';
import { Orbit, Scrap } from '../components/Mascots';
import CosmicButton from '../components/CosmicButton';
import GlassCard from '../components/GlassCard';
import CosmicPath from '../components/CosmicPath';
import StarField from '../components/StarField';
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper';
import EventCard, { EventModal } from '../components/EventCard';
import { events, eventCategories } from '../data/events';

const EventsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden cosmic-bg">
        <StarField density={60} />
        <CosmicPath variant="wave" className="bottom-0 opacity-50" />
        
        <div className="absolute top-[30%] right-[10%] hidden lg:block">
          <Scrap size="md" variant="float" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#FFD700] font-['Syncopate'] text-sm tracking-[0.3em] uppercase mb-4">
              50+ Events
            </p>
            <h1 className="font-['Syncopate'] text-4xl md:text-6xl lg:text-7xl tracking-wider 
                           text-white mb-6 text-glow-cyan">
              EVENTS
            </h1>
            <p className="text-[#94A3B8] text-lg md:text-xl leading-relaxed">
              From hackathons to dance battles, find your stage in the cosmos. 
              Compete, perform, and showcase your talents.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <SectionWrapper className="bg-[#020204] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-80">
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-3 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
                           rounded-full text-white placeholder-[#64748B] focus:outline-none 
                           focus:border-[#00F0FF] focus:shadow-[0_0_15px_rgba(0,240,255,0.2)]
                           transition-all duration-300"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B]">🔍</span>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {eventCategories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category.name
                      ? 'bg-[#00F0FF] text-[#050505] shadow-[0_0_20px_rgba(0,240,255,0.5)]'
                      : 'bg-[rgba(255,255,255,0.05)] text-[#94A3B8] border border-[rgba(255,255,255,0.1)] hover:border-[#00F0FF] hover:text-[#00F0FF]'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Events Grid */}
      <SectionWrapper className="cosmic-bg py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Count */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-[#94A3B8]">
              Showing <span className="text-[#00F0FF]">{filteredEvents.length}</span> events
            </p>
            <div className="hidden md:flex items-center gap-2">
              <Orbit size="sm" variant="static" />
              <span className="text-[#64748B] text-sm">Find your event!</span>
            </div>
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  onViewDetails={() => setSelectedEvent(event)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Scrap size="lg" variant="static" className="mx-auto mb-6 opacity-50" />
              <h3 className="font-['Syncopate'] text-xl text-white mb-4">No Events Found</h3>
              <p className="text-[#94A3B8]">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </SectionWrapper>

      {/* Schedule Overview */}
      <SectionWrapper className="bg-[#020204]" showPath pathVariant="section" pathPosition="top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="SCHEDULE OVERVIEW" subtitle="Three Days of Action" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                day: 'Day 1', 
                date: 'March 15', 
                events: ['Cosmic Code Hackathon Begins', 'Astro Quiz', 'Starlight Canvas', 'Opening Ceremony'],
                color: '#00F0FF'
              },
              { 
                day: 'Day 2', 
                date: 'March 16', 
                events: ['Stellar Debate', 'Rocket Pitch', 'Nebula Nights', 'Tech Workshops'],
                color: '#FFD700'
              },
              { 
                day: 'Day 3', 
                date: 'March 17', 
                events: ['Galaxy Beats', 'Cyber Heist', 'Hackathon Finale', 'Pro Night & Closing'],
                color: '#FF00FF'
              }
            ].map((day, index) => (
              <GlassCard key={index} className="p-8 hover-lift">
                <div 
                  className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
                  style={{ backgroundColor: `${day.color}20`, color: day.color }}
                >
                  {day.day}
                </div>
                <h3 className="font-['Syncopate'] text-2xl text-white mb-2">{day.date}</h3>
                <ul className="space-y-3 mt-6">
                  {day.events.map((event, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#94A3B8] text-sm">
                      <span style={{ color: day.color }}>▸</span>
                      {event}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper className="cosmic-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <Orbit size="lg" variant="wave" />
          </div>
          <h2 className="font-['Syncopate'] text-3xl md:text-5xl tracking-wider text-white mb-6 text-glow-cyan">
            READY TO COMPETE?
          </h2>
          <p className="text-[#94A3B8] text-lg mb-8 max-w-2xl mx-auto">
            Get your passes now and register for your favorite events. 
            Early bird discounts are running out!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CosmicButton to="/passes" variant="neon" size="xl" icon="🎫">
              Get Passes
            </CosmicButton>
            <CosmicButton to="/contact" variant="ghost" size="xl">
              Have Questions?
            </CosmicButton>
          </div>
        </div>
      </SectionWrapper>

      {/* Event Modal */}
      {selectedEvent && (
        <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </div>
  );
};

export default EventsPage;
