import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Orbit } from '../components/Mascots';
import GlassCard from '../components/GlassCard';
import StarField from '../components/StarField';
import CosmicPath from '../components/CosmicPath';
import { loginUser } from '../utils/auth';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    setTimeout(() => {
      const result = loginUser(formData.email, formData.password);
      setIsLoading(false);
      
      if (result.success) {
        setSuccess('Login successful! Redirecting...');
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } else {
        setError(result.message);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden cosmic-bg">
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

      <div className="relative z-10 w-full max-w-md px-4">
        <div className="absolute -top-16 right-0 hidden sm:block">
          <Orbit size="md" variant="float" />
        </div>

        <GlassCard variant="strong" className="chamfered-lg p-8 relative overflow-visible">
          <div className="absolute inset-0 chamfered-lg bg-gradient-to-b from-[rgba(0,240,255,0.1)] to-transparent opacity-50" />
          
          <div className="relative z-10">
            <div className="text-center mb-8">
              <h1 className="font-['Syncopate'] text-3xl tracking-wider text-white mb-2">
                WELCOME BACK
              </h1>
              <p className="text-[#94A3B8] text-sm">Enter your credentials to access your account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 rounded-xl bg-[rgba(255,68,68,0.1)] border border-[rgba(255,68,68,0.3)] text-red-400 text-sm">
                  ⚠️ {error}
                </div>
              )}
              {success && (
                <div className="p-4 rounded-xl bg-[rgba(0,255,136,0.1)] border border-[rgba(0,255,136,0.3)] text-green-400 text-sm">
                  ✅ {success}
                </div>
              )}
              <div>
                <label className="block text-[#94A3B8] text-sm mb-2">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 bg-transparent border-b-2 border-[rgba(0,240,255,0.3)]
                               text-white placeholder-[#64748B] focus:outline-none 
                               focus:border-[#00F0FF] transition-all duration-300
                               text-glow-cyan"
                    placeholder="astronaut@cosmos.space"
                  />
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[#64748B]">📧</span>
                </div>
              </div>

              <div>
                <label className="block text-[#94A3B8] text-sm mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 bg-transparent border-b-2 border-[rgba(0,240,255,0.3)]
                               text-white placeholder-[#64748B] focus:outline-none 
                               focus:border-[#00F0FF] transition-all duration-300"
                    placeholder="••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#00F0FF]
                               transition-colors duration-300"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-[rgba(255,255,255,0.2)] bg-transparent
                               checked:bg-[#00F0FF] focus:ring-[#00F0FF]"
                  />
                  <span className="text-[#94A3B8] text-sm">Remember me</span>
                </label>
                <Link to="#" className="text-[#00F0FF] text-sm hover:underline">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#00F0FF] via-[#FFD700] to-[#00F0FF]
                                bg-[length:200%_100%] animate-shimmer rounded-xl opacity-80" />
                <div className="relative px-8 py-4 flex items-center justify-center gap-3
                                font-['Syncopate'] font-bold tracking-wider text-[#050505]">
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#050505] border-t-transparent rounded-full animate-spin" />
                      AUTHENTICATING...
                    </>
                  ) : (
                    <>
                      <span className="text-lg">🔐</span>
                      INITIATE LOGIN
                    </>
                  )}
                </div>
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-[#94A3B8] text-sm">
                New to the cosmos?{' '}
                <Link to="/signup" className="text-[#FFD700] hover:underline font-medium">
                  Create an account
                </Link>
              </p>
            </div>

            <div className="mt-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-[rgba(255,255,255,0.1)]" />
                <span className="text-[#64748B] text-xs">OR CONTINUE WITH</span>
                <div className="flex-1 h-px bg-[rgba(255,255,255,0.1)]" />
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                {['G', '𝕏', 'in'].map((provider, index) => (
                  <button
                    key={index}
                    className="py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
                               text-white hover:border-[#00F0FF] hover:text-[#00F0FF]
                               transition-all duration-300 font-bold"
                  >
                    {provider}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default LoginPage;
