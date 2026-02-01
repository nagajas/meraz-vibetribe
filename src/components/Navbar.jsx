import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navigation } from '../data/siteData';
import CosmicButton from './CosmicButton';
import { getCurrentUser, logoutUser, getCart } from '../utils/auth';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [cartItemCount, setCartItemCount] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    // Check for logged in user on route change
    setCurrentUser(getCurrentUser());
    // Update cart count
    const cart = getCart();
    setCartItemCount(cart.pass ? 1 + cart.addons.length : 0);
  }, [location]);

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    navigate('/');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled || isMobileMenuOpen
        ? 'bg-[rgba(5,5,5,0.98)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.1)] shadow-[0_0_30px_rgba(0,0,0,0.5)]' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00F0FF] via-[#FFD700] to-[#FF00FF] 
                              flex items-center justify-center font-['Orbitron'] font-bold text-[#050505]
                              group-hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-all duration-300">
                M
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-[#00F0FF] to-[#FFD700] rounded-lg blur opacity-30 
                              group-hover:opacity-60 transition-opacity duration-300" />
            </div>
            <span className="font-['Syncopate'] text-lg tracking-wider text-white 
                             group-hover:text-[#00F0FF] transition-colors duration-300">
              MERAZ
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 
                           rounded-full relative group ${
                  location.pathname === item.path
                    ? 'text-[#00F0FF]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {item.name}
                {location.pathname === item.path && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 
                                   bg-[#00F0FF] rounded-full shadow-[0_0_10px_#00F0FF]" />
                )}
                <span className="absolute inset-0 rounded-full bg-[rgba(0,240,255,0.1)] 
                                 scale-0 group-hover:scale-100 transition-transform duration-300" />
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Cart Icon */}
            <Link 
              to="/cart" 
              className="relative p-2 text-[#94A3B8] hover:text-[#00F0FF] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-[#00F0FF] to-[#FFD700] 
                                 rounded-full flex items-center justify-center text-[10px] font-bold text-[#050505]">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {currentUser ? (
              <>
                <Link 
                  to="/profile" 
                  className="flex items-center gap-2 text-[#94A3B8] text-sm hover:text-[#00F0FF] transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#FFD700] p-0.5">
                    <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center">
                      <span className="text-xs font-bold text-white">{currentUser.name.charAt(0)}</span>
                    </div>
                  </div>
                  <span>{currentUser.name.split(' ')[0]}</span>
                </Link>
                <CosmicButton onClick={handleLogout} variant="ghost" size="sm">
                  Logout
                </CosmicButton>
              </>
            ) : (
              <>
                <CosmicButton to="/login" variant="ghost" size="sm">
                  Login
                </CosmicButton>
                <CosmicButton to="/signup" variant="primary" size="sm">
                  Sign Up
                </CosmicButton>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center"
          >
            <div className="flex flex-col gap-1.5 items-center justify-center">
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`} />
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-4 space-y-2 border-t border-[rgba(255,255,255,0.1)] bg-[rgba(5,5,5,0.98)] backdrop-blur-xl">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`block px-4 py-3 rounded-xl transition-all duration-300 ${
                  location.pathname === item.path
                    ? 'bg-[rgba(0,240,255,0.1)] text-[#00F0FF] border border-[rgba(0,240,255,0.3)]'
                    : 'text-[#94A3B8] hover:bg-[rgba(255,255,255,0.05)] hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Cart Link in Mobile */}
            <Link
              to="/cart"
              className={`block px-4 py-3 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                location.pathname === '/cart'
                  ? 'bg-[rgba(0,240,255,0.1)] text-[#00F0FF] border border-[rgba(0,240,255,0.3)]'
                  : 'text-[#94A3B8] hover:bg-[rgba(255,255,255,0.05)] hover:text-white'
              }`}
            >
              🛒 Cart
              {cartItemCount > 0 && (
                <span className="px-2 py-0.5 bg-gradient-to-r from-[#00F0FF] to-[#FFD700] 
                                 rounded-full text-xs font-bold text-[#050505]">
                  {cartItemCount}
                </span>
              )}
            </Link>
            
            <div className="flex gap-3 pt-4 px-4">
              {currentUser ? (
                <>
                  <CosmicButton to="/profile" variant="primary" size="sm" className="flex-1">
                    My Profile
                  </CosmicButton>
                  <CosmicButton onClick={handleLogout} variant="ghost" size="sm" className="flex-1">
                    Logout
                  </CosmicButton>
                </>
              ) : (
                <>
                  <CosmicButton to="/login" variant="ghost" size="sm" className="flex-1">
                    Login
                  </CosmicButton>
                  <CosmicButton to="/signup" variant="primary" size="sm" className="flex-1">
                    Sign Up
                  </CosmicButton>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
