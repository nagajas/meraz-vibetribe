import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scrap } from '../components/Mascots';
import GlassCard from '../components/GlassCard';
import StarField from '../components/StarField';
import CosmicPath from '../components/CosmicPath';
import { saveUser, loginUser } from '../utils/auth';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (step === 1) {
      setStep(2);
    } else {
      // Validate passwords match
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      
      if (formData.password.length < 8) {
        setError('Password must be at least 8 characters');
        return;
      }

      setIsLoading(true);
      
      setTimeout(() => {
        const result = saveUser({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          college: formData.college,
          password: formData.password
        });
        
        setIsLoading(false);
        
        if (result.success) {
          // Auto login after signup
          loginUser(formData.email, formData.password);
          setSuccess('Account created successfully! Redirecting...');
          setTimeout(() => {
            navigate('/');
          }, 1500);
        } else {
          setError(result.message);
        }
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden cosmic-bg py-20">
      <StarField density={100} />
      <CosmicPath variant="diagonal" className="opacity-30" />

      <div className="absolute top-8 left-8 z-20">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00F0FF] via-[#FFD700] to-[#FF00FF] 
                            flex items-center justify-center font-['Orbitron'] font-bold text-[#050505]
                            group-hover:shadow-[0_0_20px_rgba(0,240,255,0.5)] transition-all duration-300">
              M
            </div>
          </div>
          <span className="font-['Syncopate'] text-lg tracking-wider text-white 
                           group-hover:text-[#00F0FF] transition-colors duration-300">
            MERAZ
          </span>
        </Link>
      </div>

      <div className="relative z-10 w-full max-w-lg px-4">
        <div className="absolute -top-12 left-0 hidden sm:block">
          <Scrap size="md" variant="float" />
        </div>

        <GlassCard variant="strong" className="chamfered-lg p-8 relative overflow-visible">
          <div className="absolute inset-0 chamfered-lg bg-gradient-to-b from-[rgba(255,215,0,0.05)] to-transparent opacity-50" />
          
          <div className="relative z-10">
            <div className="text-center mb-8">
              <h1 className="font-['Syncopate'] text-3xl tracking-wider text-white mb-2">
                JOIN THE COSMOS
              </h1>
              <p className="text-[#94A3B8] text-sm">Create your account and begin your journey</p>
            </div>

            <div className="flex items-center justify-center gap-4 mb-8">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                                  transition-all duration-300 ${
                    step >= s 
                      ? 'bg-[#FFD700] text-[#050505] shadow-[0_0_15px_rgba(255,215,0,0.5)]' 
                      : 'bg-[rgba(255,255,255,0.1)] text-[#64748B]'
                  }`}>
                    {s}
                  </div>
                  {s === 1 && (
                    <div className={`w-16 h-0.5 transition-all duration-300 ${
                      step > 1 ? 'bg-[#FFD700]' : 'bg-[rgba(255,255,255,0.1)]'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm text-center">
                {error}
              </div>
            )}
            
            {success && (
              <div className="mb-4 p-3 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-sm text-center">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {step === 1 ? (
                <>
                  <div>
                    <label className="block text-[#94A3B8] text-sm mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 bg-transparent border-b-2 border-[rgba(255,215,0,0.3)]
                                 text-white placeholder-[#64748B] focus:outline-none 
                                 focus:border-[#FFD700] transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-[#94A3B8] text-sm mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 bg-transparent border-b-2 border-[rgba(255,215,0,0.3)]
                                 text-white placeholder-[#64748B] focus:outline-none 
                                 focus:border-[#FFD700] transition-all duration-300"
                      placeholder="astronaut@cosmos.space"
                    />
                  </div>

                  <div>
                    <label className="block text-[#94A3B8] text-sm mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 bg-transparent border-b-2 border-[rgba(255,215,0,0.3)]
                                 text-white placeholder-[#64748B] focus:outline-none 
                                 focus:border-[#FFD700] transition-all duration-300"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label className="block text-[#94A3B8] text-sm mb-2">College/University</label>
                    <input
                      type="text"
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 bg-transparent border-b-2 border-[rgba(255,215,0,0.3)]
                                 text-white placeholder-[#64748B] focus:outline-none 
                                 focus:border-[#FFD700] transition-all duration-300"
                      placeholder="Your institution name"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-[#94A3B8] text-sm mb-2">Create Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength={8}
                        className="w-full px-4 py-4 bg-transparent border-b-2 border-[rgba(255,215,0,0.3)]
                                   text-white placeholder-[#64748B] focus:outline-none 
                                   focus:border-[#FFD700] transition-all duration-300"
                        placeholder="Min. 8 characters"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-0 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#FFD700]
                                   transition-colors duration-300"
                      >
                        {showPassword ? '🙈' : '👁️'}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#94A3B8] text-sm mb-2">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-4 bg-transparent border-b-2 border-[rgba(255,215,0,0.3)]
                                 text-white placeholder-[#64748B] focus:outline-none 
                                 focus:border-[#FFD700] transition-all duration-300"
                      placeholder="Re-enter your password"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`flex-1 h-1 rounded transition-all duration-300 ${
                            formData.password.length >= i * 2
                              ? i <= 2 ? 'bg-[#FF4444]' : i <= 3 ? 'bg-[#FFD700]' : 'bg-[#00FF88]'
                              : 'bg-[rgba(255,255,255,0.1)]'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-[#64748B] text-xs">
                      {formData.password.length < 4 ? 'Too weak' : 
                       formData.password.length < 6 ? 'Weak' :
                       formData.password.length < 8 ? 'Good' : 'Strong'}
                    </p>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      required
                      className="w-5 h-5 mt-0.5 rounded border-[rgba(255,255,255,0.2)] bg-transparent
                                 checked:bg-[#FFD700] focus:ring-[#FFD700]"
                    />
                    <span className="text-[#94A3B8] text-sm">
                      I agree to the Terms of Service and Privacy Policy
                    </span>
                  </label>
                </>
              )}

              <div className="flex gap-4 pt-4">
                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 rounded-xl border border-[rgba(255,255,255,0.2)]
                               text-[#94A3B8] font-['Syncopate'] tracking-wider
                               hover:border-[#FFD700] hover:text-[#FFD700]
                               transition-all duration-300"
                  >
                    ← BACK
                  </button>
                )}
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FFD700]
                                  bg-[length:200%_100%] animate-shimmer rounded-xl" />
                  <div className="relative px-8 py-4 flex items-center justify-center gap-3
                                  font-['Syncopate'] font-bold tracking-wider text-[#050505]">
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#050505] border-t-transparent rounded-full animate-spin" />
                        CREATING...
                      </>
                    ) : step === 1 ? (
                      'CONTINUE →'
                    ) : (
                      <>
                        <span className="text-lg">🚀</span>
                        LAUNCH ACCOUNT
                      </>
                    )}
                  </div>
                </button>
              </div>
            </form>

            <div className="mt-8 text-center">
              <p className="text-[#94A3B8] text-sm">
                Already have an account?{' '}
                <Link to="/login" className="text-[#00F0FF] hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default SignupPage;
