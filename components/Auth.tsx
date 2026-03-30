import React, { useState } from 'react';
import { Shield, ArrowRight, Lock, Mail, User } from 'lucide-react';

interface AuthProps {
  onLogin: (user: any) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ email, name: email.split('@')[0] });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Side: Branding/Info */}
      <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-between bg-gray-50 border-r border-gray-100">
        <div className="flex items-center gap-4">
          <div className="bg-black p-2">
            <Shield className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase text-black">FlowGuard</span>
        </div>
        
        <div className="max-w-md">
          <h1 className="text-6xl font-bold text-black tracking-tighter leading-none mb-8 uppercase">
            Secure Your <br />
            <span className="text-gray-300">Software Flow.</span>
          </h1>
          <p className="text-gray-500 font-medium text-lg leading-relaxed">
            The industry standard for behavior-aware risk management. Protect your team from burnout and your projects from delays with AI-driven insights.
          </p>
        </div>

        <div className="flex gap-12 text-[10px] font-bold text-gray-300 uppercase tracking-widest">
          <div>© 2026 FlowGuard AI</div>
          <div className="hover:text-black cursor-pointer transition-colors">Privacy Policy</div>
          <div className="hover:text-black cursor-pointer transition-colors">Terms of Service</div>
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="w-full md:w-1/2 p-12 md:p-24 flex items-center justify-center bg-white">
        <div className="w-full max-w-sm space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-black tracking-tight uppercase leading-none">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-400 font-medium text-sm">
              {isLogin ? 'Enter your credentials to access the command center.' : 'Join the elite teams using behavior-aware intelligence.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="relative group">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block transition-colors group-focus-within:text-black">Email Address</label>
                <div className="flex items-center border-b border-gray-100 focus-within:border-black transition-all pb-2">
                  <Mail size={16} className="text-gray-200 mr-4" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-transparent text-sm font-bold text-black placeholder:text-gray-200 focus:outline-none"
                  />
                </div>
              </div>

              <div className="relative group">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block transition-colors group-focus-within:text-black">Password</label>
                <div className="flex items-center border-b border-gray-100 focus-within:border-black transition-all pb-2">
                  <Lock size={16} className="text-gray-200 mr-4" />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-transparent text-sm font-bold text-black placeholder:text-gray-200 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all flex items-center justify-center gap-3 group"
            >
              {isLogin ? 'Authenticate' : 'Register'}
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="pt-8 border-t border-gray-50 text-center">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-black transition-colors"
            >
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
