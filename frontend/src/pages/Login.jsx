import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Mail, Lock, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

import { login } from '../services/api';

const Login = () => {
  const [formData, setFormData] = React.useState({ email: '', password: '' });
  const [error, setError] = React.useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await login(formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = '/';
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px]"></div>
      
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 glass rounded-[32px] overflow-hidden shadow-2xl relative z-10 border border-white/10">
        <div className="p-8 md:p-16 flex flex-col justify-center bg-dark/50">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-cyan flex items-center justify-center rounded-2xl shadow-[0_0_20px_rgba(34,211,238,0.5)]">
              <FlaskConical className="text-dark" size={28} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white">ChemCore</h1>
          </div>

          <div className="space-y-2 mb-10">
            <h2 className="text-4xl font-bold text-white tracking-tight">Access System</h2>
            <p className="text-slate-500 text-lg">Enter your industrial credentials to continue.</p>
          </div>

          {error && <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-sm">{error}</div>}

          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400 ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan transition-colors" size={20} />
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-cyan/50 focus:bg-white/[0.08] transition-all text-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-semibold text-slate-400">Password</label>
                <a href="#" className="text-xs text-cyan hover:underline font-medium">Forgot Access?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan transition-colors" size={20} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:border-cyan/50 focus:bg-white/[0.08] transition-all text-white"
                  required
                />
              </div>
            </div>


            <button 
              type="submit"
              className="w-full py-4 bg-cyan text-dark font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-cyan/90 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all active:scale-[0.98] mt-4"
            >
              Sign In <ArrowRight size={20} />
            </button>
          </form>

          <p className="text-center mt-12 text-slate-500 text-sm">
            Don't have access? <span className="text-cyan font-bold cursor-pointer hover:underline">Contact Administrator</span>
          </p>
        </div>

        <div className="hidden md:flex flex-col justify-between p-16 bg-gradient-to-br from-cyan-950 to-dark border-l border-white/5 relative bg-dark">
          <div className="space-y-12 relative z-10">
            <div className="glass-card bg-white/5 border-white/10 p-8 transform rotate-[-2deg] hover:rotate-0 transition-transform cursor-default">
              <div className="flex items-center gap-4 mb-4 text-cyan">
                <ShieldCheck size={32} />
                <h4 className="text-xl font-bold">Secure Infrastructure</h4>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                ChemCore uses multi-layered encryption to protect industrial secrets and production data.
              </p>
            </div>

            <div className="glass-card bg-white/5 border-white/10 p-8 transform rotate-[2deg] hover:rotate-0 transition-transform cursor-default">
              <div className="flex items-center gap-4 mb-4 text-emerald">
                <Cpu size={32} />
                <h4 className="text-xl font-bold">Real-time Analysis</h4>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Our engine processes thousands of parameters to ensure manufacturing efficiency.
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-12 border-t border-white/10">
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.2em] mb-4">Core Technology Partners</p>
            <div className="flex items-center gap-8 opacity-40">
              <div className="h-6 w-24 bg-white/20 rounded-lg"></div>
              <div className="h-6 w-20 bg-white/20 rounded-lg"></div>
              <div className="h-6 w-28 bg-white/20 rounded-lg"></div>
            </div>
          </div>
          
          {/* Decorative Grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #22d3ee 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
      </div>

      <p className="absolute bottom-6 text-slate-600 text-[10px] uppercase font-bold tracking-[0.3em]">
        ChemCore Manufacturing OS v4.1.2024
      </p>
    </div>
  );
};

export default Login;
