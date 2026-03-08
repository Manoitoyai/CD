import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, PlayCircle, Search, Album, ChevronRight } from 'lucide-react';

export default function Home({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden mesh-gradient">
      {/* Ambient Background Effects */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-primary-violet/10 rounded-full blur-[128px] pointer-events-none z-0"></div>
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-primary-violet/5 rounded-full blur-[128px] pointer-events-none z-0"></div>

      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-primary-violet to-purple-900 shadow-lg shadow-primary-violet/30">
              <Album className="text-white w-6 h-6" />
            </div>
            <h2 className="text-white text-2xl font-display font-bold tracking-wider leading-none">LUXURA</h2>
          </div>
          
          <nav className="hidden md:flex items-center gap-10">
            <button onClick={() => onNavigate('home')} className="text-white text-sm font-medium tracking-wide">Home</button>
            <button onClick={() => onNavigate('dashboard')} className="text-slate-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Dashboard</button>
            <button className="text-slate-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Collections</button>
            <button className="text-slate-300 hover:text-white text-sm font-medium tracking-wide transition-colors">Membership</button>
          </nav>

          <div className="flex items-center gap-6">
            <Search className="text-slate-300 hover:text-white cursor-pointer w-5 h-5" />
            <ShoppingBag onClick={() => onNavigate('checkout')} className="text-slate-300 hover:text-white cursor-pointer w-5 h-5" />
            <button 
              onClick={() => onNavigate('login')}
              className="hidden sm:flex items-center justify-center h-10 px-6 rounded border border-primary-violet/50 text-white text-sm font-bold tracking-wide hover:bg-primary-violet/20 transition-all duration-300 neon-glow"
            >
              LOGIN
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-grow pt-32 pb-12">
        <section className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-8 max-w-xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary-violet/30 bg-primary-violet/10 w-fit">
                <span className="w-2 h-2 rounded-full bg-primary-violet animate-pulse"></span>
                <span className="text-xs uppercase tracking-widest text-purple-200 font-bold">Premium Sound</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-black leading-tight text-white drop-shadow-2xl">
                Sound in <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-violet to-white">High Fidelity</span>
              </h1>
              
              <p className="text-slate-400 text-lg font-light leading-relaxed max-w-md border-l-2 border-primary-violet/30 pl-6">
                Immerse yourself in the world's most exclusive collection of CDs and Vinyls. Delivered with cinematic elegance to your doorstep.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <button className="h-14 px-8 rounded bg-gradient-to-r from-primary-violet to-purple-900 text-white font-bold tracking-widest uppercase hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary-violet/40 flex items-center justify-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  Rent Now
                </button>
                <button className="h-14 px-8 rounded border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-bold tracking-widest uppercase transition-colors duration-300 flex items-center justify-center bg-black/20 backdrop-blur-sm">
                  Explore
                </button>
              </div>

              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-white/10">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background-dark bg-slate-700 bg-center bg-cover" style={{ backgroundImage: `url(https://picsum.photos/seed/user${i}/100/100)` }}></div>
                  ))}
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold">12k+ Audiophiles</span>
                  <span className="text-slate-500 text-xs">Joined our exclusive club</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-[320px] md:w-[420px] aspect-square rounded-2xl glass-panel p-6 transform rotate-y-12 rotate-x-6 hover:rotate-0 transition-transform duration-700 ease-out shadow-2xl shadow-primary-violet/20 border border-white/10 group">
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary-violet rounded-full blur-[40px] opacity-60"></div>
                
                <div className="w-full h-full rounded-full bg-black relative overflow-hidden shadow-inner flex items-center justify-center animate-[spin_20s_linear_infinite] group-hover:pause">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-70 mix-blend-overlay"></div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent rounded-full"></div>
                  <div className="w-1/3 h-1/3 rounded-full bg-gradient-to-br from-gray-900 to-black border-4 border-gray-800 flex items-center justify-center z-10 relative">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-display">Luxura</span>
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/5 flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-primary-violet/20 flex items-center justify-center text-primary-violet">
                    <div className="flex gap-0.5 items-end h-4">
                      <div className="w-1 bg-primary-violet animate-bounce" style={{ animationDuration: '0.8s' }}></div>
                      <div className="w-1 bg-primary-violet animate-bounce" style={{ animationDuration: '1.2s' }}></div>
                      <div className="w-1 bg-primary-violet animate-bounce" style={{ animationDuration: '1s' }}></div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-sm font-bold truncate">Midnight Sonata</h4>
                    <p className="text-gray-400 text-xs truncate">Beethoven • Remastered</p>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform">
                    <PlayCircle className="w-5 h-5 fill-current" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Collections */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-end justify-between mb-10 border-b border-white/5 pb-4">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-2">Featured Collections</h2>
              <p className="text-slate-400 text-sm">Curated selections for the discerning listener.</p>
            </div>
            <button className="hidden sm:flex items-center gap-2 text-primary-violet hover:text-white transition-colors text-sm font-bold uppercase tracking-wide">
              View All
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Classical Masterpieces', img: 'https://picsum.photos/seed/classical/400/400', tag: 'Rare' },
              { title: 'Jazz Noir', img: 'https://picsum.photos/seed/jazz/400/400' },
              { title: 'Cinematic Soundtracks', img: 'https://picsum.photos/seed/cinema/400/400', tag: 'New' },
              { title: 'Limited Vinyls', img: 'https://picsum.photos/seed/vinyl/400/400' },
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative rounded-xl overflow-hidden glass-panel border border-white/5 transition-all duration-300"
              >
                <div className="relative aspect-square overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                  {item.tag && (
                    <div className="absolute top-3 right-3 z-20">
                      <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-black/50 backdrop-blur-sm text-white border border-white/10 rounded">{item.tag}</span>
                    </div>
                  )}
                </div>
                <div className="p-5 relative z-20 -mt-12">
                  <h3 className="text-xl font-display font-bold text-white mb-1 group-hover:text-primary-violet transition-colors">{item.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">Premium curated selection for high-fidelity listening.</p>
                  <button className="w-full h-10 rounded flex items-center justify-center gap-2 bg-white/5 hover:bg-primary-violet border border-white/10 hover:border-primary-violet text-white text-sm font-medium transition-all duration-300">
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/5 bg-black/40 backdrop-blur-xl mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <Album className="text-primary-violet w-6 h-6" />
              <h2 className="text-white text-xl font-display font-bold tracking-wider">LUXURA</h2>
            </div>
            <p className="text-slate-500 text-sm text-center md:text-left max-w-xs">
              Elevating the auditory experience through curated excellence and premium service.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-slate-400 text-sm font-medium">
            <button className="hover:text-primary-violet transition-colors">Privacy Policy</button>
            <button className="hover:text-primary-violet transition-colors">Terms of Service</button>
            <button className="hover:text-primary-violet transition-colors">Contact Support</button>
            <button className="hover:text-primary-violet transition-colors">FAQ</button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-4 border-t border-white/5">
          <p className="text-center text-xs text-slate-600">© 2026 Luxura Audio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
