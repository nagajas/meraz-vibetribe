import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GlassCard from './GlassCard';
import CosmicButton from './CosmicButton';
import { getCurrentUser, registerForEvent, isRegisteredForEvent } from '../utils/auth';

const EventCard = ({ event, onViewDetails }) => {
  return (
    <GlassCard 
      className="group relative"
      hover={true}
    >
      <div className="p-6 md:p-8">
        <div 
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
          style={{ 
            backgroundColor: `${event.color}15`,
            color: event.color,
            border: `1px solid ${event.color}40`
          }}
        >
          <span>{event.icon}</span>
          {event.category}
        </div>

        <h3 className="font-['Syncopate'] text-xl md:text-2xl tracking-wide text-white mb-3
                       group-hover:text-glow-cyan transition-all duration-300">
          {event.name}
        </h3>

        <p className="text-[#94A3B8] text-sm leading-relaxed mb-6 line-clamp-3">
          {event.description}
        </p>

        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-3 text-sm">
            <span className="text-[#FFD700]">📅</span>
            <span className="text-[#94A3B8]">{event.date}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-[#FFD700]">📍</span>
            <span className="text-[#94A3B8]">{event.venue}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-[#FFD700]">👥</span>
            <span className="text-[#94A3B8]">{event.teamSize}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[rgba(255,255,255,0.1)]">
          <div>
            <p className="text-xs text-[#64748B]">Prize Pool</p>
            <p className="text-lg font-bold text-[#FFD700]">{event.prize}</p>
          </div>
          <CosmicButton 
            variant="ghost" 
            size="sm"
            onClick={() => onViewDetails && onViewDetails(event)}
          >
            View Details
          </CosmicButton>
        </div>

        <div 
          className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 
                     group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
          style={{ backgroundColor: event.color }}
        />
      </div>
    </GlassCard>
  );
};

export const EventModal = ({ event, onClose }) => {
  const navigate = useNavigate();
  const [isRegistered, setIsRegistered] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const currentUser = getCurrentUser();

  useEffect(() => {
    if (event && currentUser) {
      setIsRegistered(isRegisteredForEvent(event.id));
    }
  }, [event, currentUser]);

  const handleRegister = () => {
    if (!currentUser) {
      setMessage({ type: 'error', text: 'Please login to register for events' });
      setTimeout(() => {
        navigate('/login');
      }, 1500);
      return;
    }

    const result = registerForEvent(event.id, event.name);
    if (result.success) {
      setIsRegistered(true);
      setMessage({ type: 'success', text: result.message });
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  if (!event) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(0,0,0,0.8)] backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <GlassCard variant="strong" className="p-8">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[rgba(255,255,255,0.1)] 
                       flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.2)]
                       transition-colors duration-300"
          >
            ✕
          </button>

          <div 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
            style={{ 
              backgroundColor: `${event.color}20`,
              color: event.color,
              border: `1px solid ${event.color}50`
            }}
          >
            <span className="text-lg">{event.icon}</span>
            {event.category}
          </div>

          <h2 className="font-['Syncopate'] text-3xl tracking-wide text-white mb-4 text-glow-cyan">
            {event.name}
          </h2>

          <p className="text-[#94A3B8] leading-relaxed mb-8">
            {event.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-[rgba(255,255,255,0.03)] rounded-xl p-4">
              <p className="text-xs text-[#64748B] mb-1">Date & Time</p>
              <p className="text-white">{event.date}</p>
              <p className="text-[#94A3B8] text-sm">{event.time}</p>
            </div>
            <div className="bg-[rgba(255,255,255,0.03)] rounded-xl p-4">
              <p className="text-xs text-[#64748B] mb-1">Venue</p>
              <p className="text-white">{event.venue}</p>
            </div>
            <div className="bg-[rgba(255,255,255,0.03)] rounded-xl p-4">
              <p className="text-xs text-[#64748B] mb-1">Team Size</p>
              <p className="text-white">{event.teamSize}</p>
            </div>
            <div className="bg-[rgba(255,255,255,0.03)] rounded-xl p-4">
              <p className="text-xs text-[#64748B] mb-1">Prize Pool</p>
              <p className="text-[#FFD700] font-bold text-xl">{event.prize}</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-['Syncopate'] text-lg tracking-wide text-white mb-4">Rules</h3>
            <ul className="space-y-2">
              {event.rules.map((rule, index) => (
                <li key={index} className="flex items-start gap-3 text-[#94A3B8] text-sm">
                  <span className="text-[#00F0FF] mt-1">▸</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4">
            {message.text && (
              <div className={`absolute bottom-24 left-8 right-8 p-3 rounded-lg text-sm text-center ${
                message.type === 'success' 
                  ? 'bg-green-500/20 border border-green-500/50 text-green-400'
                  : 'bg-red-500/20 border border-red-500/50 text-red-400'
              }`}>
                {message.text}
              </div>
            )}
            <CosmicButton 
              variant={isRegistered ? "ghost" : "primary"} 
              size="lg" 
              className="flex-1"
              onClick={handleRegister}
              disabled={isRegistered}
            >
              {isRegistered ? '✓ Registered' : 'Register Now'}
            </CosmicButton>
            <CosmicButton variant="ghost" size="lg" onClick={onClose}>
              Close
            </CosmicButton>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default EventCard;
