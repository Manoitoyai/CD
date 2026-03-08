import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Info, CreditCard, ChevronRight, Lock, Plus, ArrowRight, Wallet, HelpCircle, Album } from 'lucide-react';

export default function Checkout({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-background-dark min-h-screen flex flex-col bg-[radial-gradient(circle_at_50%_0%,#1e1b4b_0%,#050507_60%)]">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 text-white cursor-pointer" onClick={() => onNavigate('home')}>
            <Album className="text-primary-violet w-8 h-8" />
            <h2 className="text-white text-xl font-bold leading-tight tracking-wider">LUXE RENTALS</h2>
          </div>
          <nav className="hidden md:flex flex-1 justify-center gap-10">
            <button onClick={() => onNavigate('home')} className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Home</button>
            <button className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Catalog</button>
            <button className="text-slate-300 hover:text-white transition-colors text-sm font-medium">My Rentals</button>
            <button className="text-slate-300 hover:text-white transition-colors text-sm font-medium">Support</button>
          </nav>
          <div className="flex items-center gap-4">
            <div className="relative flex items-center justify-center size-10 rounded-full hover:bg-white/5 transition-colors text-white cursor-pointer">
              <ShoppingBag size={20} />
              <span className="absolute top-1 right-1 size-2 bg-primary-violet rounded-full"></span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10 flex flex-col items-start gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Secure Checkout</h1>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="text-slate-400 flex items-center gap-2"><ShoppingBag size={16} /> Cart</span>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-primary-violet flex items-center gap-2"><Info size={16} /> Info</span>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-slate-600 flex items-center gap-2"><CreditCard size={16} /> Payment</span>
            <ChevronRight size={14} className="text-slate-600" />
            <span className="text-slate-600">Success</span>
          </div>
          <div className="h-1 w-full max-w-md bg-white/10 rounded-full mt-2 overflow-hidden">
            <div className="h-full w-1/2 bg-gradient-to-r from-purple-600 to-pink-600 shadow-[0_0_10px_rgba(124,58,237,0.5)]"></div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 xl:gap-16">
          {/* Left Side: Forms */}
          <div className="flex-1 space-y-8">
            <section className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl">
              <h3 className="text-xl font-semibold text-white flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center size-8 rounded-full bg-white/10 text-sm">1</span>
                Shipping Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="First Name" placeholder="Jane" />
                <Input label="Last Name" placeholder="Doe" />
                <div className="md:col-span-2">
                  <Input label="Address Line 1" placeholder="123 Music Ave, Suite 100" />
                </div>
                <Input label="City" placeholder="New York" />
                <Input label="Postal Code" placeholder="10001" />
              </div>
            </section>

            <section className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl">
              <h3 className="text-xl font-semibold text-white flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center size-8 rounded-full bg-white/10 text-sm">2</span>
                Delivery Method
              </h3>
              <div className="space-y-4">
                <DeliveryOption label="Standard Delivery" sub="3-5 business days" price="Free" active />
                <DeliveryOption label="Express Courier" sub="1-2 business days, insurance included" price="$14.00" />
              </div>
            </section>

            <section className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white flex items-center gap-3">
                  <span className="flex items-center justify-center size-8 rounded-full bg-white/10 text-sm">3</span>
                  Payment
                </h3>
                <div className="flex gap-2 text-slate-400">
                  <Lock size={16} />
                  <span className="text-sm font-medium">Encrypted & Secure</span>
                </div>
              </div>
              
              <div className="flex gap-4 mb-6">
                <button className="flex-1 h-12 rounded-lg bg-white/5 border border-primary-violet text-primary-violet font-medium flex items-center justify-center gap-2">
                  <CreditCard size={18} /> Card
                </button>
                <button className="flex-1 h-12 rounded-lg bg-transparent border border-white/10 hover:bg-white/5 text-slate-300 transition-colors flex items-center justify-center gap-2">
                  <Wallet size={18} /> Crypto
                </button>
              </div>

              <div className="space-y-6">
                <Input label="Card Number" placeholder="0000 0000 0000 0000" icon={<CreditCard size={18} />} />
                <div className="grid grid-cols-2 gap-6">
                  <Input label="Expiration Date" placeholder="MM / YY" />
                  <Input label="CVC" placeholder="123" icon={<HelpCircle size={18} />} />
                </div>
              </div>
            </section>
          </div>

          {/* Right Side: Summary */}
          <div className="w-full lg:w-[420px] shrink-0">
            <div className="sticky top-28 bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl flex flex-col gap-6">
              <h3 className="text-xl font-bold text-white">Order Summary</h3>
              
              <div className="flex flex-col gap-4">
                <SummaryItem title="Neon Nights - Special Edition" sub="Vinyl • Limited Run" price="$45.00" img="https://picsum.photos/seed/album1/100/100" />
                <SummaryItem title="Synthwave Classics" sub="CD • Remastered" price="$22.50" img="https://picsum.photos/seed/album2/100/100" />
              </div>

              <div className="h-px w-full bg-white/10"></div>

              <div className="flex gap-3">
                <input className="bg-black/30 border border-white/10 h-12 w-full rounded-lg px-4 text-white placeholder:text-slate-600 text-sm focus:border-primary-violet outline-none" placeholder="Promo Code" />
                <button className="h-12 w-12 shrink-0 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors text-white">
                  <Plus size={20} />
                </button>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Subtotal</span>
                  <span>$67.50</span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Shipping</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Taxes</span>
                  <span>$5.40</span>
                </div>
                <div className="h-px w-full bg-white/10 my-2"></div>
                <div className="flex justify-between items-end">
                  <span className="text-white font-semibold">Total</span>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block mb-1">USD</span>
                    <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">$72.90</span>
                  </div>
                </div>
              </div>

              <button className="w-full h-14 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg shadow-xl hover:scale-[1.02] transition-all duration-300 mt-2 flex items-center justify-center gap-2 group">
                Complete Order
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm">© 2026 Luxe Rentals. All rights reserved. <br/>Designed for the ultimate listening experience.</p>
        </div>
      </footer>
    </div>
  );
}

function Input({ label, placeholder, icon }: { label: string, placeholder: string, icon?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-slate-300">{label}</span>
      <div className="relative">
        <input className="bg-black/30 border border-white/10 h-12 w-full rounded-lg px-4 text-white placeholder:text-slate-600 focus:border-primary-violet outline-none transition-all" placeholder={placeholder} />
        {icon && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">{icon}</div>}
      </div>
    </div>
  );
}

function DeliveryOption({ label, sub, price, active = false }: { label: string, sub: string, price: string, active?: boolean }) {
  return (
    <div className={`border rounded-xl p-4 flex items-center justify-between transition-all cursor-pointer ${active ? 'border-pink-600 bg-pink-600/10' : 'border-white/10 hover:bg-white/5'}`}>
      <div className="flex items-center gap-4">
        <div className={`size-5 rounded-full border-2 flex items-center justify-center ${active ? 'border-pink-600' : 'border-slate-500'}`}>
          {active && <div className="size-2.5 rounded-full bg-pink-600"></div>}
        </div>
        <div>
          <p className="text-white font-medium">{label}</p>
          <p className="text-slate-400 text-sm">{sub}</p>
        </div>
      </div>
      <span className="text-white font-bold">{price}</span>
    </div>
  );
}

function SummaryItem({ title, sub, price, img }: { title: string, sub: string, price: string, img: string }) {
  return (
    <div className="flex gap-4 items-center">
      <div className="size-16 rounded-lg bg-slate-800 overflow-hidden border border-white/10 shrink-0">
        <img src={img} alt={title} className="w-full h-full object-cover opacity-80" />
      </div>
      <div className="flex-1">
        <h4 className="text-white font-medium text-sm leading-tight">{title}</h4>
        <p className="text-slate-400 text-xs mt-1">{sub}</p>
      </div>
      <p className="text-white font-medium">{price}</p>
    </div>
  );
}
