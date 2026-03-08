import React from 'react';
import { motion } from 'motion/react';
import { Album, Mail, Lock, Eye, EyeOff, Github, Chrome, ArrowRight } from 'lucide-react';

export default function Login({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="min-h-screen w-full flex bg-background-dark overflow-hidden">
      {/* Left: Branding/Visual */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center p-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/smoke/1200/1200')] bg-cover bg-center opacity-40 mix-blend-screen"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary-violet/20 via-transparent to-black"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-lg"
        >
          <div className="w-16 h-1 bg-primary-violet mb-8"></div>
          <h1 className="text-5xl font-display font-black text-white leading-tight mb-8">
            Experience High-Fidelity <br/>
            <span className="italic">Cinema Sound</span>
          </h1>
          <p className="text-slate-400 text-lg font-light leading-relaxed">
            Unlock an exclusive library of rare CDs and vinyls, curated for the true audiophile. Immerse yourself in the purity of uncompressed audio.
          </p>
          
          <div className="mt-20 p-6 glass-panel rounded-2xl flex items-center gap-4 w-fit">
            <div className="flex gap-0.5 items-end h-4">
              <div className="w-1 bg-primary-violet animate-bounce" style={{ animationDuration: '0.8s' }}></div>
              <div className="w-1 bg-primary-violet animate-bounce" style={{ animationDuration: '1.2s' }}></div>
              <div className="w-1 bg-primary-violet animate-bounce" style={{ animationDuration: '1s' }}></div>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Now Playing</span>
              <span className="text-white text-sm font-medium">Midnight Jazz Collective</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right: Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-20 relative">
        <div className="absolute top-10 left-10 lg:hidden flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
          <Album className="text-primary-violet w-8 h-8" />
          <h2 className="text-white text-xl font-display font-bold tracking-wider">LUXURA</h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-3xl shadow-2xl"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-slate-400">Sign in to your premium account</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
              <div className="relative">
                <input 
                  type="email" 
                  className="w-full h-14 bg-black/30 border border-white/10 rounded-xl px-4 text-white focus:border-primary-violet outline-none transition-all"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="w-full h-14 bg-black/30 border border-white/10 rounded-xl px-4 pr-12 text-white focus:border-primary-violet outline-none transition-all"
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                <input type="checkbox" className="rounded border-white/10 bg-black/30 text-primary-violet focus:ring-primary-violet" />
                Remember me
              </label>
              <button className="text-primary-violet hover:text-purple-300 transition-colors">Forgot password?</button>
            </div>

            <button 
              onClick={() => onNavigate('dashboard')}
              className="w-full h-14 bg-primary-violet text-white font-bold rounded-xl shadow-lg shadow-primary-violet/30 hover:bg-purple-600 transition-all flex items-center justify-center gap-2 group"
            >
              Sign In
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background-dark px-4 text-slate-500 tracking-widest">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="h-14 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-3 text-slate-300 hover:bg-white/10 transition-all">
              <Chrome size={20} />
              Google
            </button>
            <button className="h-14 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-3 text-slate-300 hover:bg-white/10 transition-all">
              <Github size={20} />
              GitHub
            </button>
          </div>

          <p className="text-center text-slate-500 text-sm mt-10">
            Not a member? <button className="text-primary-violet hover:text-purple-300 font-medium">Create an account</button>
          </p>
        </motion.div>

        <div className="mt-12 flex gap-6 text-xs text-slate-600">
          <button className="hover:text-slate-400 transition-colors">Privacy Policy</button>
          <button className="hover:text-slate-400 transition-colors">Terms of Service</button>
          <button className="hover:text-slate-400 transition-colors">Support</button>
        </div>
      </div>
    </div>
  );
}
