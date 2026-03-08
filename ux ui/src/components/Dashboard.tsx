import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  Disc, 
  ShoppingCart, 
  BarChart3, 
  Bell, 
  Settings, 
  MoreVertical,
  TrendingUp,
  TrendingDown,
  Download
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

export default function Dashboard({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-dark">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col justify-between border-r border-white/5 bg-black/40 backdrop-blur-xl z-20 h-full">
        <div className="flex flex-col gap-6 p-6">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="relative flex items-center justify-center size-10 rounded-full bg-gradient-to-br from-primary-violet to-purple-900 shadow-lg shadow-primary-violet/40">
              <Disc className="text-white w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-white text-lg font-bold tracking-wide">LuxDisc</h1>
              <p className="text-slate-400 text-[10px] font-medium tracking-wider uppercase">Admin Portal</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2 mt-4">
            <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active />
            <NavItem icon={<Users size={20} />} label="Customers" />
            <NavItem icon={<Disc size={20} />} label="Products" />
            <NavItem icon={<ShoppingCart size={20} />} label="Orders" badge="3" />
            <NavItem icon={<BarChart3 size={20} />} label="Reports" />
          </nav>
        </div>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
            <div className="size-9 rounded-full bg-cover bg-center ring-2 ring-primary-violet/30" style={{ backgroundImage: "url('https://picsum.photos/seed/admin/100/100')" }}></div>
            <div className="flex flex-col">
              <p className="text-sm font-medium text-white">James K.</p>
              <p className="text-xs text-slate-500">Super Admin</p>
            </div>
            <MoreVertical className="text-slate-500 ml-auto w-5 h-5" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary-violet/10 to-transparent pointer-events-none z-0"></div>
        
        <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 bg-black/20 backdrop-blur-xl z-10 shrink-0">
          <h2 className="text-xl font-bold text-white tracking-tight">Dashboard Overview</h2>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 size-2 bg-red-500 rounded-full border border-background-dark"></span>
            </button>
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 relative z-10">
          <div className="max-w-7xl mx-auto flex flex-col gap-8">
            {/* Hero Banner */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative w-full rounded-2xl overflow-hidden min-h-[220px] flex items-end shadow-2xl group"
            >
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/abstract/1200/400')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
              <div className="relative z-10 p-8 flex flex-col md:flex-row md:items-end justify-between w-full gap-4">
                <div>
                  <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-purple-200 uppercase bg-primary-violet/20 border border-primary-violet/20 rounded-full backdrop-blur-sm">Premium Insights</span>
                  <h3 className="text-3xl font-bold text-white mb-2">Welcome back, James</h3>
                  <p className="text-slate-300 max-w-md">Your platform performance is up by <span className="text-emerald-400 font-semibold">+24%</span> this week. Keep up the excellent curation.</p>
                </div>
                <button className="px-6 py-2.5 bg-white text-black font-semibold rounded-lg hover:bg-slate-200 transition-colors shadow-xl flex items-center gap-2">
                  <Download size={18} />
                  Download Report
                </button>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard icon={<Disc className="text-primary-violet" />} label="Total Rentals" value="1,245" trend="+12%" up />
              <StatCard icon={<Users className="text-blue-400" />} label="Active Members" value="892" trend="+5%" up />
              <StatCard icon={<BarChart3 className="text-purple-400" />} label="Revenue" value="$124.5k" trend="+18%" up />
              <StatCard icon={<ShoppingCart className="text-orange-400" />} label="Pending Returns" value="34" trend="-2%" />
            </div>

            {/* Chart */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">Rental Trends</h3>
                  <p className="text-sm text-slate-400 mt-1">Monthly performance over the last 6 months</p>
                </div>
                <div className="flex items-center gap-2 bg-black/50 p-1 rounded-lg border border-white/5">
                  <button className="px-3 py-1.5 text-xs font-medium text-white bg-white/10 rounded shadow-sm">Monthly</button>
                  <button className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors">Weekly</button>
                  <button className="px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors">Daily</button>
                </div>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#16161a', border: '1px solid #ffffff10', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#7c3aed" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false, badge }: { icon: React.ReactNode, label: string, active?: boolean, badge?: string }) {
  return (
    <button className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${active ? 'bg-primary-violet/10 border border-primary-violet/20 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
      <span className={`${active ? 'text-primary-violet' : 'group-hover:text-purple-300'}`}>{icon}</span>
      <span className="text-sm font-medium">{label}</span>
      {badge && <span className="ml-auto text-[10px] font-bold bg-primary-violet text-white px-1.5 py-0.5 rounded-md">{badge}</span>}
    </button>
  );
}

function StatCard({ icon, label, value, trend, up = false }: { icon: React.ReactNode, label: string, value: string, trend: string, up?: boolean }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl flex flex-col gap-4 group hover:border-primary-violet/30 transition-all">
      <div className="flex justify-between items-start">
        <div className="p-3 rounded-lg bg-white/5">
          {icon}
        </div>
        <span className={`text-sm font-medium flex items-center gap-1 px-2 py-1 rounded-md border ${up ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-orange-400 bg-orange-500/10 border-orange-500/20'}`}>
          {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {trend}
        </span>
      </div>
      <div>
        <p className="text-slate-400 text-sm font-medium">{label}</p>
        <h4 className="text-3xl font-bold text-white mt-1">{value}</h4>
      </div>
    </div>
  );
}
