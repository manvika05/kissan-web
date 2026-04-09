import React, { useState } from 'react';
import { 
  BarChart3, Users, Package, ShoppingBag, TrendingUp, Search, 
  Filter, MoreHorizontal, Settings, ShieldCheck, IndianRupee, MapPin, 
  ChevronRight, Database, Globe 
} from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { useMockData } from '../context/MockDataContext';

const AdminDashboard = () => {
  const { crops = [], orders = [], users = [] } = useMockData() || {};
  const [activeTab, setActiveTab] = useState('Overview');

  const stats = [
    { title: 'Global Revenue', value: '₹14.2M', trend: '+12%', icon: <IndianRupee size={22} />, color: 'bg-nature-600' },
    { title: 'Registered Users', value: users.length, trend: 'Live', icon: <Users size={22} />, color: 'bg-nature-500' },
    { title: 'Active Listings', value: crops.length + 1500, trend: '+15%', icon: <Package size={22} />, color: 'bg-nature-700' },
    { title: 'Completed Orders', value: orders.length + 840, trend: '+5%', icon: <ShoppingBag size={22} />, color: 'bg-nature-800' },
  ];

  return (
    <div className="space-y-12 animate-fade-in pb-20 font-sans bg-substrate-50">
      {/* Header Area - Using Substrate & Nature Contrast */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 md:gap-12 overflow-hidden">
        <div className="space-y-2">
           <div className="inline-flex px-4 py-1.5 bg-nature-900 text-nature-300 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 shadow-xl">
             System Administrator Console
           </div>
           <h1 className="text-4xl md:text-6xl font-black text-nature-900 tracking-tighter leading-none">
             Market <span className="text-gradient">Overview</span>
           </h1>
           <p className="text-xl text-nature-800/60 font-medium tracking-tight">Nationwide Agricultural Network Hub v4.2.1 Stable</p>
        </div>
        <div className="flex items-center space-x-4 w-full md:w-auto">
           <div className="relative group flex-1 md:w-80">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-nature-400 group-focus-within:text-nature-600 transition-premium z-10" size={20} />
              <input 
                placeholder="Search logs, actors, nodes..." 
                className="w-full pl-14 py-4 rounded-premium bg-white border border-nature-100 shadow-sm focus:shadow-2xl focus:border-nature-200 transition-premium text-lg font-bold outline-none" 
              />
           </div>
           <button className="p-4 bg-white rounded-premium border border-nature-100 shadow-sm hover:shadow-xl transition-all text-nature-400 hover:text-nature-600 group">
              <Filter size={24} className="group-hover:rotate-180 transition-transform duration-700" />
           </button>
        </div>
      </div>

      {/* Global Indicators Grid - Using card-premium */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
         {stats.map((stat, i) => (
           <div key={i} className="card-premium p-10 group relative overflow-hidden active:scale-95">
              <div className={`absolute top-0 right-0 w-32 h-32 ${stat.color} opacity-5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-1000`}></div>
              <div className={`${stat.color} w-16 h-16 rounded-premium flex items-center justify-center text-white mb-8 shadow-xl shadow-nature-200 transition-premium group-hover:rotate-6`}>
                 {stat.icon}
              </div>
              <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-2">{stat.title}</p>
              <div className="flex items-end justify-between pt-1">
                 <h3 className="text-4xl font-black text-nature-900 tracking-tighter">{stat.value}</h3>
                 <span className="text-[10px] font-black text-nature-600 bg-nature-50 px-3 py-1.5 rounded-full border border-nature-100">{stat.trend}</span>
              </div>
           </div>
         ))}
      </div>

      <div className="card-premium overflow-hidden">
        <div className="p-10 flex items-center justify-between border-b border-substrate-100">
          <div>
            <h3 className="text-2xl font-black text-nature-900 tracking-tighter leading-none">Registered Users</h3>
            <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mt-2 px-1">Live Admin API Data</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-substrate-100/50">
              <tr className="border-b border-substrate-100">
                <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-widest">Name</th>
                <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-widest">Email</th>
                <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-widest">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-substrate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-substrate-100/40 transition-premium">
                  <td className="px-10 py-6 font-black text-nature-900">{u.name}</td>
                  <td className="px-10 py-6 font-bold text-nature-800">{u.email}</td>
                  <td className="px-10 py-6">
                    <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border bg-nature-100 text-nature-700 border-nature-200">
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td className="px-10 py-8 text-nature-500 font-bold" colSpan={3}>
                    No users loaded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
         {/* Big Data Visualization Area */}
         <div className="lg:col-span-2 space-y-10">
            <div className="card-premium p-12 h-full relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-nature-500/5 rounded-full blur-[100px] pointer-events-none"></div>
               
               <div className="flex flex-col sm:flex-row justify-between items-center mb-16 gap-6">
                  <div>
                    <h3 className="text-3xl font-black text-nature-900 tracking-tighter flex items-center leading-none">
                      <TrendingUp className="text-nature-600 mr-4" size={32} />
                      Network Throughput
                    </h3>
                    <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mt-2 px-1">Market Activity Stream</p>
                  </div>
                  <div className="flex p-1.5 bg-substrate-100 rounded-2xl border border-nature-100 shadow-inner">
                     {['1D', '1W', '1M', '1Y'].map(f => (
                       <button key={f} className={`px-5 py-2.5 rounded-xl text-xs font-black transition-premium ${f === '1M' ? 'bg-nature-900 text-white shadow-2xl' : 'text-nature-400 hover:text-nature-900 hover:bg-white'}`}>
                          {f}
                       </button>
                     ))}
                  </div>
               </div>
               
               {/* Visual Chart Bars Structure */}
               <div className="flex items-end justify-between h-72 gap-4 px-2 border-b border-substrate-200">
                  {[45, 62, 85, 34, 55, 91, 72, 88, 41, 67, 72, 85].map((h, i) => (
                    <div key={i} className="flex-1 group relative">
                       <div 
                         className="w-full rounded-t-xl transition-all duration-1000 bg-nature-600 group-hover:bg-nature-400 group-hover:shadow-2xl group-hover:-translate-y-2" 
                         style={{ height: `${h}%`, transitionDelay: `${i * 50}ms` }}
                       ></div>
                       <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-premium bg-nature-900 text-white text-[10px] font-black px-4 py-2 rounded-xl pointer-events-none z-20 shadow-2xl scale-75 group-hover:scale-100">
                          {h}% Vol.
                       </div>
                    </div>
                  ))}
               </div>
               <div className="flex justify-between items-center px-4 pt-16">
                  <div className="flex items-center space-x-10">
                     <div className="flex items-center text-[10px] font-black text-nature-900 uppercase tracking-widest"><div className="w-3 h-3 rounded-full bg-nature-600 mr-3"></div> Producers</div>
                     <div className="flex items-center text-[10px] font-black text-nature-300 uppercase tracking-widest"><div className="w-3 h-3 rounded-full bg-substrate-200 mr-3"></div> Consumers</div>
                  </div>
                  <button className="text-[10px] font-black uppercase tracking-widest text-nature-600 hover:translate-x-3 transition-premium px-6 py-3 flex items-center">
                    Export Raw JSON Data <ChevronRight size={14} className="ml-2" />
                  </button>
               </div>
            </div>
         </div>

         {/* Geospatial / System Pulse Column - Using glass-dark */}
         <div className="space-y-10">
            <div className="bg-substrate-100 rounded-[3rem] p-12 text-nature-900 relative overflow-hidden shadow-2xl shadow-nature-200/40 border border-nature-200 h-full flex flex-col justify-between group active:scale-[0.98] transition-premium">
               <div className="absolute top-0 right-0 w-48 h-48 bg-nature-300/30 rounded-full blur-[100px] group-hover:scale-150 transition-transform duration-1000 pointer-events-none"></div>
               <div className="space-y-6 relative z-10">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="text-2xl font-black flex items-center tracking-tighter leading-none text-nature-950">
                       <MapPin className="text-nature-600 mr-4" size={28} />
                        Network Peaks
                     </h3>
                     <div className="p-3 bg-white rounded-2xl border border-nature-200 group-hover:rotate-12 transition-premium text-nature-700">
                        <Globe size={20} />
                     </div>
                  </div>
                  <div className="space-y-8 pt-4">
                     {[
                       { label: 'Punjab State', val: 82, color: 'bg-nature-500' },
                       { label: 'Haryana Core', val: 64, color: 'bg-nature-400' },
                       { label: 'Maharashtra', val: 51, color: 'bg-nature-600' },
                       { label: 'Uttar Pradesh', val: 38, color: 'bg-nature-700' },
                     ].map((loc, i) => (
                       <div key={i} className="space-y-2.5">
                          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-nature-800">
                             <span>{loc.label}</span>
                             <span className="text-nature-950">{loc.val}% Pulse</span>
                          </div>
                          <div className="h-2 w-full bg-nature-100 rounded-full overflow-hidden p-0.5 border border-nature-200">
                             <div 
                               className={`h-full ${loc.color} rounded-full transition-all duration-[1.5s] shadow-[0_0_15px_rgba(0,0,0,0.2)]`} 
                               style={{ width: `${loc.val}%`, transitionDelay: `${i * 100}ms` }}
                             ></div>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
               
               <div className="pt-16 flex flex-col gap-6 relative z-10">
                  <div className="flex items-center space-x-5 bg-white p-6 rounded-premium border border-nature-200 backdrop-blur-md">
                     <ShieldCheck className="text-nature-600" size={28} />
                     <p className="text-xs font-bold text-nature-900 leading-relaxed">System identity: <span className="font-black text-nature-700">ADMIN-01X</span>. Secure monitoring.</p>
                  </div>
                  <button className="btn-nature w-full py-5 font-black text-base shadow-2xl shadow-nature-950/20 group-hover:scale-[1.02]">
                    Sync All Nodes Now
                  </button>
               </div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
         {/* Global Config Panel */}
         <div className="card-premium p-12 flex flex-col group active:scale-95">
            <div className="flex items-center justify-between mb-12">
               <div className="flex items-center space-x-5">
                  <div className="w-14 h-14 bg-substrate-100 text-nature-900 rounded-premium flex items-center justify-center shadow-inner border border-nature-100 group-hover:bg-nature-900 group-hover:text-white transition-premium">
                    <Database size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-nature-900 tracking-tighter leading-none">Global Config</h3>
               </div>
               <button className="p-3 text-nature-300 hover:text-nature-900 transition-premium"><MoreHorizontal size={24} /></button>
            </div>
            
            <form className="space-y-8 flex-1">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Logistics Base Fee (₹)</label>
                  <input type="number" defaultValue={50} className="w-full py-4 px-6 bg-substrate-100 border-none rounded-premium font-black text-lg focus:bg-white focus:ring-1 focus:ring-nature-200 outline-none" />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">KM Distance Multiple (₹)</label>
                  <input type="number" defaultValue={12} className="w-full py-4 px-6 bg-substrate-100 border-none rounded-premium font-black text-lg focus:bg-white focus:ring-1 focus:ring-nature-200 outline-none" />
               </div>
               
               <div className="pt-8 mt-auto">
                 <button className="w-full bg-nature-900 text-white rounded-premium py-5 font-black uppercase tracking-widest text-[10px] hover:bg-black transition-premium shadow-xl">
                   Commit Engine Updates
                 </button>
               </div>
            </form>
         </div>

         {/* Operational Queue Table */}
         <div className="lg:col-span-2 card-premium overflow-hidden flex flex-col">
            <div className="p-10 flex items-center justify-between border-b border-substrate-100">
               <div>
                  <h3 className="text-2xl font-black text-nature-900 tracking-tighter leading-none">Operational Queue</h3>
                  <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mt-2 px-1">Recent Market Mutations</p>
               </div>
               <div className="flex space-x-3">
                  <button className="px-5 py-2.5 rounded-xl bg-substrate-100 text-[10px] font-black text-nature-900 uppercase tracking-widest border border-nature-100 hover:bg-nature-100 transition-premium">Audit Log</button>
                  <button className="btn-nature px-5 py-2.5 text-[10px] uppercase tracking-widest">Export CSV</button>
               </div>
            </div>
            <div className="flex-1 overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-substrate-100/50">
                     <tr className="border-b border-substrate-100">
                        <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-widest">ID / Originator</th>
                        <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-widest">Resource / Node</th>
                        <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-widest">Valuation</th>
                        <th className="px-10 py-6 text-[10px] font-black text-nature-400 uppercase tracking-widest text-right">Pulse Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-substrate-100">
                     {[
                       { id: '#62819', user: 'Anil Kumar', crop: 'Basmati Rice', price: '₹4,500', status: 'Pending Approval' },
                       { id: '#62820', user: 'Sunita Mehra', crop: 'Wheat Grade A', price: '₹8,200', status: 'In Transit' },
                       { id: '#62821', user: 'Prakash R.', crop: 'Onions Premium', price: '₹2,100', status: 'Finalized' },
                       { id: '#62822', user: 'Vikram S.', crop: 'Red Chillies', price: '₹12,400', status: 'In Transit' },
                     ].map((ord, i) => (
                       <tr key={i} className="hover:bg-substrate-100/50 transition-premium cursor-pointer group/row">
                          <td className="px-10 py-8">
                             <p className="font-black text-nature-900 group-hover/row:text-nature-600 transition-premium tracking-tight leading-none">NET-ORD{ord.id}</p>
                             <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mt-1.5">{ord.user}</p>
                          </td>
                          <td className="px-10 py-8">
                             <div className="flex items-center text-sm font-bold text-nature-800">
                                <Package size={14} className="mr-3 text-nature-300" />
                                {ord.crop}
                             </div>
                          </td>
                          <td className="px-10 py-8">
                             <p className="font-black text-nature-900 text-base">{ord.price}</p>
                          </td>
                          <td className="px-10 py-8 text-right">
                             <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                               ord.status === 'Finalized' ? 'bg-nature-100 text-nature-700 border-nature-200' : 
                               ord.status === 'In Transit' ? 'bg-substrate-200 text-nature-900 border-nature-300' : 'bg-white text-nature-400 border-nature-100'
                             }`}>
                               <div className={`w-1.5 h-1.5 rounded-full mr-2.5 ${ord.status === 'Finalized' ? 'bg-nature-600 animate-pulse' : 'bg-nature-400'}`}></div>
                               {ord.status}
                             </span>
                          </td>
                       </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
