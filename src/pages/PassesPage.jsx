import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Orbit, Scrap } from '../components/Mascots';
import CosmicButton from '../components/CosmicButton';
import GlassCard from '../components/GlassCard';
import CosmicPath from '../components/CosmicPath';
import StarField from '../components/StarField';
import SectionWrapper, { SectionTitle } from '../components/SectionWrapper';
import { passes, addOns } from '../data/passes';
import { 
  getCurrentUser, 
  setCartPass, 
  getCart, 
  addAddonToCart, 
  removeAddonFromCart 
} from '../utils/auth';

// Local PassCard component with selection support
const PassCard = ({ pass, onSelect, isSelected }) => {
  return (
    <div className="relative">
      {pass.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <div className="px-4 py-1 bg-gradient-to-r from-[#FFD700] to-[#FFA500] 
                          rounded-full text-[#050505] text-xs font-bold tracking-wider
                          shadow-[0_0_20px_rgba(255,215,0,0.5)]">
            MOST POPULAR
          </div>
        </div>
      )}
      
      <GlassCard 
        variant={pass.popular ? 'yellow' : 'default'}
        className={`relative overflow-hidden transition-all duration-500 ${
          pass.popular ? 'scale-105 z-10' : 'hover:scale-102'
        } ${isSelected ? 'ring-2 ring-[#00F0FF] shadow-[0_0_30px_rgba(0,240,255,0.3)]' : ''}`}
      >
        <div className="p-8">
          <div className="text-center mb-8">
            <span className="text-5xl mb-4 block">{pass.icon}</span>
            <h3 
              className="font-['Syncopate'] text-2xl tracking-wider mb-2"
              style={{ color: pass.color }}
            >
              {pass.name}
            </h3>
            <p className="text-[#94A3B8] text-sm">{pass.subtitle}</p>
          </div>

          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-[#64748B] line-through text-lg">₹{pass.originalPrice}</span>
              <span className="bg-[#00FF88] text-[#050505] text-xs px-2 py-0.5 rounded-full font-bold">
                {Math.round((1 - pass.price / pass.originalPrice) * 100)}% OFF
              </span>
            </div>
            <div className="flex items-baseline justify-center">
              <span className="text-[#94A3B8] text-xl">₹</span>
              <span className="text-5xl font-bold text-white">{pass.price}</span>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-xs text-[#64748B] uppercase tracking-wider mb-4">What's Included</p>
            <ul className="space-y-3">
              {pass.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 text-sm">
                  <span className="text-[#00FF88] mt-0.5">✓</span>
                  <span className="text-[#F8FAFC]">{feature}</span>
                </li>
              ))}
              {pass.notIncluded.map((feature, index) => (
                <li key={`not-${index}`} className="flex items-start gap-3 text-sm opacity-50">
                  <span className="text-[#FF4444] mt-0.5">✗</span>
                  <span className="text-[#94A3B8] line-through">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <CosmicButton 
            variant={isSelected ? 'ghost' : (pass.popular ? 'neon' : 'primary')} 
            size="lg" 
            className="w-full"
            onClick={() => onSelect(pass)}
          >
            {isSelected ? '✓ Selected' : `Get ${pass.name} Pass`}
          </CosmicButton>
        </div>

        <div 
          className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[80px] opacity-20 pointer-events-none"
          style={{ backgroundColor: pass.color }}
        />
        <div 
          className="absolute bottom-0 left-0 w-32 h-32 rounded-full blur-[60px] opacity-15 pointer-events-none"
          style={{ backgroundColor: pass.color }}
        />
      </GlassCard>
    </div>
  );
};

// Local AddOnCard component with toggle support
const AddOnCard = ({ addon, isSelected, onToggle }) => {
  return (
    <GlassCard className={`p-4 flex items-center justify-between transition-all duration-300 ${
      isSelected ? 'border-[#00F0FF] bg-[rgba(0,240,255,0.05)]' : ''
    }`}>
      <div>
        <h4 className="text-white font-medium mb-1">{addon.name}</h4>
        <p className="text-[#94A3B8] text-sm">{addon.description}</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-[#FFD700] font-bold">+₹{addon.price}</span>
        <button 
          onClick={() => onToggle(addon)}
          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center
                     transition-all duration-300 text-sm font-bold ${
            isSelected 
              ? 'border-[#00F0FF] bg-[#00F0FF] text-[#050505]' 
              : 'border-[rgba(255,255,255,0.2)] text-[#94A3B8] hover:border-[#00F0FF] hover:text-[#00F0FF]'
          }`}
        >
          {isSelected ? '✓' : '+'}
        </button>
      </div>
    </GlassCard>
  );
};

const PassesPage = () => {
  const navigate = useNavigate();
  const addonsRef = useRef(null);
  const [selectedPass, setSelectedPass] = useState(null);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [showAddons, setShowAddons] = useState(false);

  useEffect(() => {
    // Load cart state
    const cart = getCart();
    if (cart.pass) {
      setSelectedPass(cart.pass);
      setSelectedAddons(cart.addons);
      setShowAddons(true);
    }
  }, []);

  const handleSelectPass = (pass) => {
    const user = getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }

    setSelectedPass(pass);
    setCartPass(pass);
    setShowAddons(true);
    
    // Scroll to addons section
    setTimeout(() => {
      addonsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleToggleAddon = (addon) => {
    const isSelected = selectedAddons.some(a => a.id === addon.id);
    if (isSelected) {
      setSelectedAddons(prev => prev.filter(a => a.id !== addon.id));
      removeAddonFromCart(addon.id);
    } else {
      setSelectedAddons(prev => [...prev, addon]);
      addAddonToCart(addon);
    }
  };

  const handleSkipAddons = () => {
    navigate('/cart');
  };

  const handleProceedToCart = () => {
    navigate('/cart');
  };

  const calculateTotal = () => {
    let total = selectedPass ? selectedPass.price : 0;
    selectedAddons.forEach(addon => {
      total += addon.price;
    });
    return total;
  };

  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden cosmic-bg">
        <StarField density={60} />
        <CosmicPath variant="wave" className="bottom-0 opacity-50" />
        
        <div className="absolute bottom-[20%] left-[5%] hidden lg:block">
          <Scrap size="md" variant="float" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#FFD700] font-['Syncopate'] text-sm tracking-[0.3em] uppercase mb-4">
              Get Your Access
            </p>
            <h1 className="font-['Syncopate'] text-4xl md:text-6xl lg:text-7xl tracking-wider 
                           text-white mb-6 text-glow-cyan">
              PASSES
            </h1>
            <p className="text-[#94A3B8] text-lg md:text-xl leading-relaxed">
              Choose your journey. From day explorers to VIP commanders, 
              we have the perfect pass for your cosmic adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Passes Section */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Early Bird Banner */}
          <GlassCard variant="neon" className="p-6 mb-16 text-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <span className="text-3xl">🚀</span>
              <div>
                <p className="font-['Syncopate'] text-lg text-[#00F0FF]">EARLY BIRD OFFER ENDS SOON!</p>
                <p className="text-[#94A3B8] text-sm">Save up to 30% on all passes. Limited time only.</p>
              </div>
              <div className="flex gap-2 font-['Orbitron']">
                {['12', '05', '23', '48'].map((num, i) => (
                  <div key={i} className="w-12 h-12 bg-[rgba(0,0,0,0.5)] rounded-lg flex items-center justify-center">
                    <span className="text-[#FFD700] text-lg">{num}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              selectedPass ? 'bg-[#00F0FF] text-[#050505]' : 'bg-[rgba(0,240,255,0.2)] text-[#00F0FF]'
            }`}>
              <span className="font-bold">1</span>
              <span className="text-sm font-medium">Choose Pass</span>
            </div>
            <div className="w-8 h-0.5 bg-[rgba(255,255,255,0.2)]" />
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              showAddons && selectedPass ? 'bg-[#FFD700] text-[#050505]' : 'bg-[rgba(255,215,0,0.2)] text-[#FFD700]'
            }`}>
              <span className="font-bold">2</span>
              <span className="text-sm font-medium">Add-Ons</span>
            </div>
            <div className="w-8 h-0.5 bg-[rgba(255,255,255,0.2)]" />
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(255,0,255,0.2)] text-[#FF00FF]">
              <span className="font-bold">3</span>
              <span className="text-sm font-medium">Checkout</span>
            </div>
          </div>

          {/* Pass Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {passes.map((pass) => (
              <PassCard 
                key={pass.id} 
                pass={pass} 
                onSelect={handleSelectPass}
                isSelected={selectedPass?.id === pass.id}
              />
            ))}
          </div>

          {/* Add-ons Section */}
          <div ref={addonsRef} className="max-w-3xl mx-auto scroll-mt-32">
            <SectionTitle title="ENHANCE YOUR EXPERIENCE" subtitle="Add-Ons (Optional)" />
            
            {!selectedPass && (
              <div className="text-center py-8">
                <p className="text-[#94A3B8]">Please select a pass first to see add-on options</p>
              </div>
            )}

            {selectedPass && (
              <>
                <div className="space-y-4 mb-8">
                  {addOns.map((addon) => (
                    <AddOnCard 
                      key={addon.id} 
                      addon={addon}
                      isSelected={selectedAddons.some(a => a.id === addon.id)}
                      onToggle={handleToggleAddon}
                    />
                  ))}
                </div>

                {/* Summary & Actions */}
                <GlassCard variant="strong" className="p-6 mb-8">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <p className="text-[#94A3B8] text-sm mb-1">Your Selection</p>
                      <p className="text-white">
                        <span className="font-['Syncopate']" style={{ color: selectedPass.color }}>
                          {selectedPass.name}
                        </span>
                        {selectedAddons.length > 0 && (
                          <span className="text-[#94A3B8]"> + {selectedAddons.length} add-on{selectedAddons.length > 1 ? 's' : ''}</span>
                        )}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#94A3B8] text-sm mb-1">Total</p>
                      <p className="font-['Orbitron'] text-2xl text-[#FFD700]">₹{calculateTotal()}</p>
                    </div>
                  </div>
                </GlassCard>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <CosmicButton 
                    variant="ghost" 
                    size="lg"
                    onClick={handleSkipAddons}
                  >
                    Skip Add-Ons
                  </CosmicButton>
                  <CosmicButton 
                    variant="neon" 
                    size="lg"
                    onClick={handleProceedToCart}
                    icon="🛒"
                  >
                    Proceed to Cart
                  </CosmicButton>
                </div>
              </>
            )}
          </div>
        </div>
      </SectionWrapper>

      {/* Comparison Table */}
      <SectionWrapper className="cosmic-bg" showPath pathVariant="wave" pathPosition="top">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="COMPARE PASSES" subtitle="What's Included" />
          
          <GlassCard className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.1)]">
                    <th className="p-6 text-left text-[#94A3B8] font-normal">Feature</th>
                    {passes.map((pass) => (
                      <th 
                        key={pass.id} 
                        className="p-6 text-center font-['Syncopate'] tracking-wide"
                        style={{ color: pass.color }}
                      >
                        {pass.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Event Access', explorer: '1 Day', voyager: '3 Days', commander: '3 Days' },
                    { feature: 'Workshops', explorer: '✓', voyager: '✓', commander: '✓' },
                    { feature: 'Pro Night', explorer: '✗', voyager: '✓', commander: '✓' },
                    { feature: 'Food Vouchers', explorer: '₹200', voyager: '₹500', commander: 'Unlimited' },
                    { feature: 'Merchandise', explorer: 'Discount', voyager: 'Kit', commander: 'Premium Kit' },
                    { feature: 'VIP Lounge', explorer: '✗', voyager: '✗', commander: '✓' },
                    { feature: 'Meet & Greet', explorer: '✗', voyager: '✗', commander: '✓' },
                    { feature: 'Accommodation', explorer: '✗', voyager: '✗', commander: '2 Nights' },
                    { feature: 'Priority Seating', explorer: '✗', voyager: '✓', commander: '✓' },
                    { feature: 'Certificate', explorer: 'Basic', voyager: '+ LOR', commander: '+ LOR' }
                  ].map((row, index) => (
                    <tr 
                      key={row.feature} 
                      className={index % 2 === 0 ? 'bg-[rgba(255,255,255,0.02)]' : ''}
                    >
                      <td className="p-4 text-[#F8FAFC] text-sm">{row.feature}</td>
                      <td className="p-4 text-center text-[#94A3B8] text-sm">
                        {row.explorer === '✓' ? <span className="text-[#00FF88]">✓</span> : 
                         row.explorer === '✗' ? <span className="text-[#FF4444]">✗</span> : row.explorer}
                      </td>
                      <td className="p-4 text-center text-[#94A3B8] text-sm">
                        {row.voyager === '✓' ? <span className="text-[#00FF88]">✓</span> : 
                         row.voyager === '✗' ? <span className="text-[#FF4444]">✗</span> : row.voyager}
                      </td>
                      <td className="p-4 text-center text-[#94A3B8] text-sm">
                        {row.commander === '✓' ? <span className="text-[#00FF88]">✓</span> : 
                         row.commander === '✗' ? <span className="text-[#FF4444]">✗</span> : row.commander}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      </SectionWrapper>

      {/* FAQ Section */}
      <SectionWrapper className="bg-[#020204]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <SectionTitle title="GOT QUESTIONS?" subtitle="FAQ" align="left" className="mb-0" />
            <Orbit size="sm" variant="float" className="hidden md:block" />
          </div>
          
          {[
            {
              q: 'Can I upgrade my pass later?',
              a: 'Yes! You can upgrade your pass at any time by paying the difference. Contact our support team to process the upgrade.'
            },
            {
              q: 'Are passes transferable?',
              a: 'Passes are non-transferable and linked to your registered email. Each participant needs their own pass.'
            },
            {
              q: 'What\'s the refund policy?',
              a: 'Full refund available up to 30 days before the event. 50% refund between 15-30 days. No refunds within 15 days.'
            },
            {
              q: 'Do I need a pass for each event?',
              a: 'Your fest pass covers entry to all events based on your pass tier. Some premium workshops may require separate registration.'
            }
          ].map((faq, index) => (
            <GlassCard key={index} className="p-6 mb-4">
              <h4 className="font-medium text-white mb-2">{faq.q}</h4>
              <p className="text-[#94A3B8] text-sm">{faq.a}</p>
            </GlassCard>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper className="cosmic-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-8">
            <Scrap size="lg" variant="wave" />
          </div>
          <h2 className="font-['Syncopate'] text-3xl md:text-5xl tracking-wider text-white mb-6 text-glow-cyan">
            READY TO JOIN?
          </h2>
          <p className="text-[#94A3B8] text-lg mb-8 max-w-2xl mx-auto">
            Don't miss out on the cosmic experience. Grab your pass today and 
            secure your spot in the galaxy's biggest fest!
          </p>
          <CosmicButton to="/signup" variant="neon" size="xl" icon="🌟">
            Register Now
          </CosmicButton>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default PassesPage;
