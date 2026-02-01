import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCurrentUser, getUserRegistrations, unregisterFromEvent, logoutUser, getUserPass, getUserAddons } from '../utils/auth';
import SectionWrapper from '../components/SectionWrapper';
import GlassCard from '../components/GlassCard';
import CosmicButton from '../components/CosmicButton';
import StarField from '../components/StarField';
import { Orbit } from '../components/Mascots';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [userPass, setUserPass] = useState(null);
  const [userAddons, setUserAddons] = useState([]);
  const [activeTab, setActiveTab] = useState('info');

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
    setRegistrations(getUserRegistrations());
    setUserPass(getUserPass());
    setUserAddons(getUserAddons());
  }, [navigate]);

  const handleUnregister = (eventId) => {
    const result = unregisterFromEvent(eventId);
    if (result.success) {
      setRegistrations(getUserRegistrations());
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  // Generate a unique fest ID based on user data
  const generateFestId = (user) => {
    if (!user) return '';
    const prefix = 'MERAZ';
    const year = '26';
    const userNum = String(user.id).slice(-4).padStart(4, '0');
    const nameCode = user.name.substring(0, 2).toUpperCase();
    return `${prefix}-${year}-${nameCode}${userNum}`;
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center cosmic-bg">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  const festId = generateFestId(user);
  const joinDate = new Date(user.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <main className="cosmic-bg min-h-screen">
      <StarField density={80} />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Profile Card */}
            <div className="w-full lg:w-1/3">
              <GlassCard variant="strong" className="p-8 relative overflow-hidden">
                {/* Glow effect */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#00F0FF] rounded-full blur-[100px] opacity-20" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#FFD700] rounded-full blur-[100px] opacity-20" />
                
                <div className="relative z-10">
                  {/* Avatar */}
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#00F0FF] via-[#FFD700] to-[#FF00FF] p-1">
                        <div className="w-full h-full rounded-full bg-[#0a0a0f] flex items-center justify-center">
                          <span className="text-4xl font-['Syncopate'] font-bold text-white">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-green-500 
                                      border-4 border-[#0a0a0f] flex items-center justify-center">
                        <span className="text-xs">✓</span>
                      </div>
                    </div>
                  </div>

                  {/* Name */}
                  <h1 className="font-['Syncopate'] text-2xl text-center text-white mb-2 tracking-wide">
                    {user.name}
                  </h1>
                  <p className="text-[#94A3B8] text-center text-sm mb-6">{user.college || 'Cosmic Explorer'}</p>

                  {/* Fest ID Card */}
                  <div className="bg-gradient-to-r from-[rgba(0,240,255,0.1)] to-[rgba(255,215,0,0.1)] 
                                  rounded-xl p-4 border border-[rgba(255,255,255,0.1)] mb-6">
                    <p className="text-[#64748B] text-xs mb-1 text-center">FEST ID</p>
                    <p className="font-['Orbitron'] text-xl text-[#FFD700] text-center tracking-widest">
                      {festId}
                    </p>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 rounded-lg bg-[rgba(255,255,255,0.03)]">
                      <p className="font-['Orbitron'] text-2xl text-[#00F0FF]">{registrations.length}</p>
                      <p className="text-[#64748B] text-xs">Events</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-[rgba(255,255,255,0.03)]">
                      <p className="font-['Orbitron'] text-lg text-[#FFD700]">
                        {userPass ? userPass.name : 'No Pass'}
                      </p>
                      <p className="text-[#64748B] text-xs">Pass</p>
                    </div>
                  </div>

                  {/* Logout Button */}
                  <CosmicButton variant="ghost" size="sm" className="w-full" onClick={handleLogout}>
                    Logout
                  </CosmicButton>
                </div>
              </GlassCard>

              {/* Mascot */}
              <div className="hidden lg:block mt-6 flex justify-center">
                <Orbit size="md" variant="float" />
              </div>
            </div>

            {/* Main Content */}
            <div className="w-full lg:w-2/3">
              {/* Tabs */}
              <div className="flex gap-2 mb-6 flex-wrap">
                {[
                  { id: 'info', label: 'Personal Info', icon: '👤' },
                  { id: 'pass', label: 'My Pass', icon: '🎟️' },
                  { id: 'events', label: 'My Events', icon: '🎪' },
                  { id: 'badge', label: 'Digital Badge', icon: '🎫' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2
                      ${activeTab === tab.id 
                        ? 'bg-gradient-to-r from-[#00F0FF] to-[#FFD700] text-[#050505]' 
                        : 'bg-[rgba(255,255,255,0.05)] text-[#94A3B8] hover:bg-[rgba(255,255,255,0.1)]'
                      }`}
                  >
                    <span>{tab.icon}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <GlassCard variant="default" className="p-6 md:p-8">
                {activeTab === 'info' && (
                  <div className="space-y-6">
                    <h2 className="font-['Syncopate'] text-xl text-white tracking-wide mb-6 flex items-center gap-3">
                      <span className="text-[#00F0FF]">◈</span>
                      Personal Information
                    </h2>
                    
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-[#64748B] text-xs uppercase tracking-wider">Full Name</label>
                        <div className="bg-[rgba(255,255,255,0.03)] rounded-lg p-4 border border-[rgba(255,255,255,0.05)]">
                          <p className="text-white">{user.name}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[#64748B] text-xs uppercase tracking-wider">Email Address</label>
                        <div className="bg-[rgba(255,255,255,0.03)] rounded-lg p-4 border border-[rgba(255,255,255,0.05)]">
                          <p className="text-white">{user.email}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[#64748B] text-xs uppercase tracking-wider">Phone Number</label>
                        <div className="bg-[rgba(255,255,255,0.03)] rounded-lg p-4 border border-[rgba(255,255,255,0.05)]">
                          <p className="text-white">{user.phone || 'Not provided'}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[#64748B] text-xs uppercase tracking-wider">College/University</label>
                        <div className="bg-[rgba(255,255,255,0.03)] rounded-lg p-4 border border-[rgba(255,255,255,0.05)]">
                          <p className="text-white">{user.college || 'Not provided'}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[#64748B] text-xs uppercase tracking-wider">Member Since</label>
                        <div className="bg-[rgba(255,255,255,0.03)] rounded-lg p-4 border border-[rgba(255,255,255,0.05)]">
                          <p className="text-white">{joinDate}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[#64748B] text-xs uppercase tracking-wider">Fest ID</label>
                        <div className="bg-[rgba(255,255,255,0.03)] rounded-lg p-4 border border-[rgba(255,255,255,0.05)]">
                          <p className="text-[#FFD700] font-['Orbitron']">{festId}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'pass' && (
                  <div>
                    <h2 className="font-['Syncopate'] text-xl text-white tracking-wide mb-6 flex items-center gap-3">
                      <span className="text-[#00F0FF]">◈</span>
                      My Festival Pass
                    </h2>

                    {!userPass ? (
                      <div className="text-center py-12">
                        <div className="text-6xl mb-4">🎟️</div>
                        <h3 className="font-['Syncopate'] text-lg text-white mb-2">No Pass Yet</h3>
                        <p className="text-[#94A3B8] mb-6">You haven't purchased a festival pass yet.</p>
                        <CosmicButton to="/passes" variant="primary">
                          Get Your Pass
                        </CosmicButton>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {/* Pass Card */}
                        <div 
                          className="relative rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.1)]"
                          style={{
                            background: `linear-gradient(135deg, ${userPass.color}15 0%, transparent 50%, ${userPass.color}10 100%)`
                          }}
                        >
                          <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] opacity-20"
                               style={{ background: userPass.color }} />
                          
                          <div className="relative p-6 md:p-8">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                              <div className="flex items-start gap-4">
                                <div 
                                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                                  style={{ background: `${userPass.color}20`, border: `1px solid ${userPass.color}40` }}
                                >
                                  {userPass.icon}
                                </div>
                                <div>
                                  <h3 className="font-['Syncopate'] text-2xl text-white tracking-wide">
                                    {userPass.name}
                                  </h3>
                                  <p className="text-[#94A3B8] text-sm mt-1">Festival Access Pass</p>
                                  <p className="text-[#64748B] text-xs mt-2">
                                    Purchased on {new Date(userPass.purchasedAt).toLocaleDateString('en-US', {
                                      year: 'numeric', month: 'long', day: 'numeric'
                                    })}
                                  </p>
                                </div>
                              </div>
                              <div className="text-right">
                                <p className="font-['Orbitron'] text-3xl" style={{ color: userPass.color }}>
                                  ₹{userPass.price}
                                </p>
                                <span 
                                  className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium"
                                  style={{ background: `${userPass.color}20`, color: userPass.color }}
                                >
                                  ✓ Active
                                </span>
                              </div>
                            </div>

                            {/* Features */}
                            <div className="mt-6 pt-6 border-t border-[rgba(255,255,255,0.1)]">
                              <p className="text-[#64748B] text-xs uppercase tracking-wider mb-4">Pass Benefits</p>
                              <div className="grid gap-3 md:grid-cols-2">
                                {userPass.features && userPass.features.map((feature, idx) => (
                                  <div key={idx} className="flex items-center gap-3 text-white">
                                    <span style={{ color: userPass.color }}>✦</span>
                                    <span className="text-sm">{feature}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Addons */}
                        {userAddons && userAddons.length > 0 && (
                          <div>
                            <h3 className="font-['Syncopate'] text-lg text-white tracking-wide mb-4 flex items-center gap-2">
                              <span className="text-[#FFD700]">+</span>
                              Add-ons Purchased
                            </h3>
                            <div className="grid gap-4 md:grid-cols-2">
                              {userAddons.map((addon, idx) => (
                                <div 
                                  key={idx}
                                  className="flex items-center gap-4 p-4 rounded-xl 
                                             bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)]"
                                >
                                  <div className="w-12 h-12 rounded-xl bg-[rgba(255,215,0,0.1)] 
                                                  flex items-center justify-center text-2xl border border-[rgba(255,215,0,0.2)]">
                                    {addon.icon}
                                  </div>
                                  <div className="flex-1">
                                    <h4 className="text-white font-medium">{addon.name}</h4>
                                    <p className="text-[#64748B] text-xs">{addon.description}</p>
                                  </div>
                                  <p className="font-['Orbitron'] text-[#FFD700]">₹{addon.price}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Purchase Summary */}
                        <div className="bg-[rgba(255,255,255,0.03)] rounded-xl p-4 border border-[rgba(255,255,255,0.1)]">
                          <div className="flex justify-between items-center">
                            <span className="text-[#94A3B8]">Total Amount Paid</span>
                            <span className="font-['Orbitron'] text-xl text-[#00F0FF]">
                              ₹{userPass.price + (userAddons ? userAddons.reduce((sum, a) => sum + a.price, 0) : 0)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'events' && (
                  <div>
                    <h2 className="font-['Syncopate'] text-xl text-white tracking-wide mb-6 flex items-center gap-3">
                      <span className="text-[#FFD700]">◈</span>
                      Registered Events
                    </h2>

                    {registrations.length === 0 ? (
                      <div className="text-center py-12">
                        <div className="text-6xl mb-4">🎪</div>
                        <h3 className="font-['Syncopate'] text-lg text-white mb-2">No Events Yet</h3>
                        <p className="text-[#94A3B8] mb-6">You haven't registered for any events yet.</p>
                        <CosmicButton to="/events" variant="primary">
                          Explore Events
                        </CosmicButton>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {registrations.map((reg) => (
                          <div 
                            key={reg.id}
                            className="flex items-center justify-between p-4 rounded-xl 
                                       bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]
                                       hover:border-[rgba(0,240,255,0.3)] transition-all duration-300"
                          >
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#FFD700] 
                                              flex items-center justify-center text-xl">
                                🎯
                              </div>
                              <div>
                                <h4 className="text-white font-medium">{reg.eventName}</h4>
                                <p className="text-[#64748B] text-sm">
                                  Registered on {new Date(reg.registeredAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <button 
                              onClick={() => handleUnregister(reg.eventId)}
                              className="px-4 py-2 rounded-lg text-sm text-red-400 
                                         bg-[rgba(239,68,68,0.1)] hover:bg-[rgba(239,68,68,0.2)]
                                         border border-red-500/30 transition-all duration-300"
                            >
                              Unregister
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'badge' && (
                  <div>
                    <h2 className="font-['Syncopate'] text-xl text-white tracking-wide mb-6 flex items-center gap-3">
                      <span className="text-[#FF00FF]">◈</span>
                      Digital Badge
                    </h2>

                    <div className="flex justify-center">
                      <div className="relative w-80">
                        {/* Badge Card */}
                        <div className="relative bg-gradient-to-br from-[#0a0a1a] via-[#1a1a2e] to-[#0a0a1a] 
                                        rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.1)]
                                        shadow-[0_0_50px_rgba(0,240,255,0.2)]">
                          
                          {/* Header */}
                          <div className="bg-gradient-to-r from-[#00F0FF] via-[#FFD700] to-[#FF00FF] p-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-[#050505] flex items-center justify-center 
                                                font-['Orbitron'] font-bold text-white text-sm">
                                  M
                                </div>
                                <span className="font-['Syncopate'] text-[#050505] font-bold tracking-wider">
                                  MERAZ
                                </span>
                              </div>
                              <span className="text-[#050505] text-sm font-bold">2026</span>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-6">
                            {/* Avatar */}
                            <div className="flex justify-center mb-4">
                              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#FFD700] p-0.5">
                                <div className="w-full h-full rounded-full bg-[#0a0a1a] flex items-center justify-center">
                                  <span className="text-3xl font-['Syncopate'] font-bold text-white">
                                    {user.name.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Name */}
                            <h3 className="font-['Syncopate'] text-lg text-white text-center mb-1">
                              {user.name}
                            </h3>
                            <p className="text-[#94A3B8] text-sm text-center mb-4">
                              {user.college || 'Cosmic Explorer'}
                            </p>

                            {/* ID */}
                            <div className="bg-[rgba(0,0,0,0.3)] rounded-lg p-3 mb-4">
                              <p className="text-[#64748B] text-xs text-center mb-1">PARTICIPANT ID</p>
                              <p className="font-['Orbitron'] text-lg text-[#FFD700] text-center tracking-widest">
                                {festId}
                              </p>
                            </div>

                            {/* QR Code Placeholder */}
                            <div className="flex justify-center">
                              <div className="w-24 h-24 bg-white rounded-lg p-2 flex items-center justify-center">
                                <div className="grid grid-cols-5 gap-0.5 w-full h-full">
                                  {Array.from({ length: 25 }).map((_, i) => (
                                    <div 
                                      key={i} 
                                      className={`${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Footer */}
                          <div className="bg-[rgba(255,255,255,0.03)] px-6 py-3 border-t border-[rgba(255,255,255,0.05)]">
                            <p className="text-[#64748B] text-xs text-center">
                              March 15-17, 2026 • Show this badge at entry
                            </p>
                          </div>

                          {/* Decorative elements */}
                          <div className="absolute top-20 right-0 w-32 h-32 bg-[#00F0FF] rounded-full blur-[80px] opacity-10" />
                          <div className="absolute bottom-20 left-0 w-32 h-32 bg-[#FFD700] rounded-full blur-[80px] opacity-10" />
                        </div>

                        {/* Download hint */}
                        <p className="text-[#64748B] text-sm text-center mt-6">
                          Screenshot this badge for quick entry
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </GlassCard>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProfilePage;
