import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import CosmicButton from '../components/CosmicButton';
import StarField from '../components/StarField';
import { Scrap } from '../components/Mascots';
import { 
  getCart, 
  getCurrentUser, 
  removeAddonFromCart, 
  clearCart,
  completePurchase 
} from '../utils/auth';

const CartPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState({ pass: null, addons: [] });
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }
    setCart(getCart());
  }, [navigate]);

  const handleRemoveAddon = (addonId) => {
    removeAddonFromCart(addonId);
    setCart(getCart());
  };

  const handleClearCart = () => {
    clearCart();
    setCart({ pass: null, addons: [] });
  };

  const calculateSubtotal = () => {
    let total = 0;
    if (cart.pass) {
      total += cart.pass.price;
    }
    cart.addons.forEach(addon => {
      total += addon.price;
    });
    return total;
  };

  const handleBuyNow = () => {
    if (!cart.pass) {
      setMessage({ type: 'error', text: 'Please select a pass first' });
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment gateway with confirm dialog
    setTimeout(() => {
      const total = calculateSubtotal();
      const confirmed = window.confirm(
        `💳 MERAZ Payment Gateway (Demo)\n\n` +
        `Order Summary:\n` +
        `${cart.pass.name} Pass: ₹${cart.pass.price}\n` +
        `${cart.addons.length > 0 ? cart.addons.map(a => `${a.name}: ₹${a.price}`).join('\n') + '\n' : ''}` +
        `\nTotal Amount: ₹${total}\n\n` +
        `Click OK to confirm payment or Cancel to abort.`
      );

      if (confirmed) {
        const result = completePurchase();
        
        if (result.success) {
          setMessage({ type: 'success', text: `🎉 ${result.message} Order ID: ${result.orderId}` });
          setCart({ pass: null, addons: [] });
          
          // Redirect to profile after 2 seconds
          setTimeout(() => {
            navigate('/profile');
          }, 2000);
        } else {
          setMessage({ type: 'error', text: result.message });
        }
      } else {
        setMessage({ type: 'error', text: 'Payment cancelled' });
      }
      
      setIsProcessing(false);
    }, 1000);
  };

  const isEmpty = !cart.pass && cart.addons.length === 0;

  return (
    <div className="min-h-screen pt-24 pb-20 cosmic-bg">
      <StarField density={60} />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#FFD700] font-['Syncopate'] text-sm tracking-[0.3em] uppercase mb-4">
            Step 3 of 3
          </p>
          <h1 className="font-['Syncopate'] text-4xl md:text-5xl tracking-wider text-white mb-4 text-glow-cyan">
            YOUR CART
          </h1>
          <p className="text-[#94A3B8]">Review your selection and complete your purchase</p>
        </div>

        {/* Messages */}
        {message.text && (
          <div className={`mb-8 p-4 rounded-xl text-center ${
            message.type === 'success' 
              ? 'bg-green-500/20 border border-green-500/50 text-green-400'
              : 'bg-red-500/20 border border-red-500/50 text-red-400'
          }`}>
            {message.text}
          </div>
        )}

        {isEmpty ? (
          <div className="text-center py-20">
            <div className="flex justify-center mb-6">
              <Scrap size="lg" variant="float" />
            </div>
            <h2 className="font-['Syncopate'] text-2xl text-white mb-4">Your Cart is Empty</h2>
            <p className="text-[#94A3B8] mb-8">Explore our passes and start your cosmic journey!</p>
            <CosmicButton to="/passes" variant="primary" size="lg">
              Browse Passes
            </CosmicButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Pass */}
              {cart.pass && (
                <GlassCard className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
                        style={{ backgroundColor: `${cart.pass.color}20` }}
                      >
                        {cart.pass.icon}
                      </div>
                      <div>
                        <p className="text-[#64748B] text-xs uppercase tracking-wider mb-1">Festival Pass</p>
                        <h3 
                          className="font-['Syncopate'] text-xl tracking-wider mb-1"
                          style={{ color: cart.pass.color }}
                        >
                          {cart.pass.name}
                        </h3>
                        <p className="text-[#94A3B8] text-sm">{cart.pass.subtitle}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[#64748B] line-through text-sm">₹{cart.pass.originalPrice}</p>
                      <p className="font-['Orbitron'] text-xl text-[#FFD700]">₹{cart.pass.price}</p>
                    </div>
                  </div>
                  
                  {/* Features Preview */}
                  <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.1)]">
                    <p className="text-[#64748B] text-xs mb-2">Includes:</p>
                    <div className="flex flex-wrap gap-2">
                      {cart.pass.features.slice(0, 4).map((feature, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[#94A3B8]">
                          {feature.length > 25 ? feature.substring(0, 25) + '...' : feature}
                        </span>
                      ))}
                      {cart.pass.features.length > 4 && (
                        <span className="text-xs px-2 py-1 rounded-full bg-[rgba(255,255,255,0.05)] text-[#94A3B8]">
                          +{cart.pass.features.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </GlassCard>
              )}

              {/* Add-ons */}
              {cart.addons.length > 0 && (
                <div>
                  <p className="text-[#64748B] text-sm uppercase tracking-wider mb-4">Add-Ons</p>
                  <div className="space-y-3">
                    {cart.addons.map((addon) => (
                      <GlassCard key={addon.id} className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-white font-medium">{addon.name}</h4>
                            <p className="text-[#94A3B8] text-sm">{addon.description}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="font-['Orbitron'] text-[#FFD700]">₹{addon.price}</p>
                            <button 
                              onClick={() => handleRemoveAddon(addon.id)}
                              className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 
                                         hover:bg-red-500/30 transition-colors flex items-center justify-center"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      </GlassCard>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Link 
                  to="/passes" 
                  className="text-[#00F0FF] hover:text-[#00F0FF]/80 transition-colors text-sm"
                >
                  ← Continue Shopping
                </Link>
                <button 
                  onClick={handleClearCart}
                  className="text-red-400 hover:text-red-300 transition-colors text-sm ml-auto"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <GlassCard variant="strong" className="p-6 sticky top-32">
                <h3 className="font-['Syncopate'] text-lg tracking-wider text-white mb-6">
                  Order Summary
                </h3>

                <div className="space-y-4 mb-6">
                  {cart.pass && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#94A3B8]">{cart.pass.name} Pass</span>
                      <span className="text-white">₹{cart.pass.price}</span>
                    </div>
                  )}
                  {cart.addons.map((addon) => (
                    <div key={addon.id} className="flex justify-between text-sm">
                      <span className="text-[#94A3B8]">{addon.name}</span>
                      <span className="text-white">₹{addon.price}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[rgba(255,255,255,0.1)] pt-4 mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#94A3B8]">Subtotal</span>
                    <span className="text-white">₹{calculateSubtotal()}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#94A3B8]">Platform Fee</span>
                    <span className="text-[#00FF88]">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#94A3B8]">Taxes</span>
                    <span className="text-[#00FF88]">Included</span>
                  </div>
                </div>

                <div className="border-t border-[rgba(255,255,255,0.1)] pt-4 mb-6">
                  <div className="flex justify-between">
                    <span className="font-['Syncopate'] text-white">Total</span>
                    <span className="font-['Orbitron'] text-2xl text-[#FFD700]">₹{calculateSubtotal()}</span>
                  </div>
                </div>

                <CosmicButton 
                  variant="neon" 
                  size="lg" 
                  className="w-full"
                  onClick={handleBuyNow}
                  disabled={isProcessing || !cart.pass}
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin">⏳</span>
                      Processing...
                    </span>
                  ) : (
                    <>
                      <span>💳</span>
                      Buy Now
                    </>
                  )}
                </CosmicButton>

                <p className="text-[#64748B] text-xs text-center mt-4">
                  By purchasing, you agree to our Terms & Conditions
                </p>

                {/* Security badges */}
                <div className="flex items-center justify-center gap-4 mt-6 pt-4 border-t border-[rgba(255,255,255,0.1)]">
                  <span className="text-[#64748B] text-xs">🔒 Secure</span>
                  <span className="text-[#64748B] text-xs">💳 SSL Encrypted</span>
                </div>
              </GlassCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
