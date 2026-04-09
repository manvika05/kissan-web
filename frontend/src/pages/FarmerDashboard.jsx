import React from 'react';
import { useMockData } from '../context/MockDataContext';
import { Package, ShoppingBag, IndianRupee, TrendingUp, Clock, CheckCircle, AlertCircle, ChevronRight, LayoutGrid } from 'lucide-react';
import Button from '../components/Button';

const FarmerDashboard = () => {
  const { crops = [], orders = [], user } = useMockData() || {};

  const myCrops = crops.filter((c) => user?.id && String(c?.farmerId) === String(user.id));
  const myOrders = orders.filter((o) => user?.id && String(o?.farmerId) === String(user.id));

  const stats = [
    { title: 'Total Listings', value: myCrops.length, icon: <Package size={24} />, color: 'bg-blue-600', text: 'text-blue-600' },
    { title: 'Active Orders', value: myOrders.length, icon: <ShoppingBag size={24} />, color: 'bg-nature-600', text: 'text-nature-600' },
    { title: 'Total Earnings', value: '₹45,200', icon: <IndianRupee size={24} />, color: 'bg-emerald-600', text: 'text-emerald-600' },
    { title: 'Profile Views', value: '1,284', icon: <TrendingUp size={24} />, color: 'bg-orange-600', text: 'text-orange-600' },
  ];

  const recentActivities = [
    { type: 'order', msg: 'New order received for Basmati Rice', time: '2 hours ago', icon: <ShoppingBag className="text-nature-600" size={18} /> },
    { type: 'listing', msg: 'Your Wheat listing is trending', time: '5 hours ago', icon: <TrendingUp className="text-blue-600" size={18} /> },
    { type: 'status', msg: 'Payment verified for Order #ORD123', time: '1 day ago', icon: <CheckCircle className="text-emerald-600" size={18} /> },
  ];

  return (
    <div className="space-y-12 animate-fade-in pb-12 font-sans">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 overflow-hidden">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black text-nature-950 tracking-tighter leading-none">
            Farmer <span className="text-nature-600">Dashboard</span>
          </h1>
          <p className="text-lg text-nature-700/60 font-medium tracking-tight">System overview and performance metrics for your harvests.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-2xl border border-nature-100 shadow-sm animate-slide-up">
          <div className="bg-nature-50 p-2 rounded-xl text-nature-600">
            <Clock size={18} />
          </div>
          <p className="text-sm font-black text-nature-900 pr-2">Last Update: {new Date().toLocaleTimeString()}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="group relative bg-white rounded-[2.5rem] p-8 shadow-sm border border-nature-50 hover:shadow-2xl hover:-translate-y-1 transition-premium overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 ${stat.color} opacity-5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform`}></div>
            <div className={`${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-nature-100`}>
              {stat.icon}
            </div>
            <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mb-1 leading-none">{stat.title}</p>
            <h3 className="text-3xl font-black text-nature-950 tracking-tighter">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Activity List */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-nature-50 h-full">
            <div className="flex items-center justify-between mb-10">
               <div>
                  <h3 className="text-2xl font-black text-nature-950 tracking-tight leading-none">Recent Activity</h3>
                  <p className="text-xs font-bold text-nature-400 uppercase tracking-widest mt-2 px-1">Global Updates</p>
               </div>
               <button className="p-3 bg-nature-50 text-nature-600 rounded-2xl hover:bg-nature-100 transition-premium">
                  <LayoutGrid size={20} />
               </button>
            </div>
            <div className="space-y-6">
              {recentActivities.map((act, i) => (
                <div key={i} className="flex items-center space-x-6 p-6 rounded-[2rem] hover:bg-nature-50/50 transition-premium border border-transparent hover:border-nature-100 group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center border border-nature-50 group-hover:scale-110 transition-premium">
                    {act.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-black text-nature-950 group-hover:text-nature-600 transition-premium">{act.msg}</p>
                    <p className="text-xs text-nature-400 font-bold uppercase tracking-widest mt-0.5">{act.time}</p>
                  </div>
                  <ChevronRight size={20} className="text-nature-100 group-hover:text-nature-400 transition-premium" />
                </div>
              ))}
            </div>
            <div className="mt-10 pt-8 border-t border-nature-50">
               <Button variant="ghost" className="text-nature-600 font-black text-xs uppercase tracking-widest px-8 py-4 rounded-2xl hover:bg-nature-50">
                  Configure Full Activity Stream
               </Button>
            </div>
          </div>
        </div>

        {/* Action Center Drawer */}
        <div className="space-y-8">
          {/* Tip Card */}
          <div className="bg-substrate-100 rounded-[3rem] p-10 text-nature-900 relative overflow-hidden shadow-2xl shadow-nature-200/40 border border-nature-200 group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-nature-300/30 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
            <div className="relative z-10 space-y-6">
               <div className="inline-flex px-4 py-1.5 bg-white rounded-full text-[10px] font-black uppercase tracking-widest border border-nature-200 text-nature-700">
                  Market Insights
               </div>
               <h3 className="text-3xl font-black leading-tight tracking-tight text-nature-950">Selling Tip!</h3>
               <p className="text-nature-800 text-base leading-relaxed font-medium">
                 Listing your crops with <span className="text-nature-950 font-bold">Organic Certification</span> increases buyer trust by up to 40% in Western markets.
               </p>
               <Button variant="primary" fullWidth className="bg-nature-500 hover:bg-nature-400 rounded-2xl py-4 font-black shadow-xl shadow-nature-500/10">
                 Upload Certificates
               </Button>
            </div>
          </div>

          {/* Quick Notice Card */}
          <div className="bg-white rounded-[3.5rem] p-10 shadow-sm border border-nature-50 space-y-8">
             <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center shadow-lg border border-orange-50">
                   <AlertCircle size={22} />
                </div>
                <h3 className="text-xl font-black text-nature-950 tracking-tight leading-none uppercase tracking-widest text-[10px]">Action Alerts</h3>
             </div>
             <div className="space-y-4">
               <div className="p-6 bg-orange-50/50 rounded-3xl border border-orange-100/50 space-y-3 group cursor-pointer hover:bg-orange-50 transition-premium">
                 <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black text-orange-800 uppercase tracking-widest">Bank Verification</p>
                    <ChevronRight size={14} className="text-orange-300" />
                 </div>
                 <p className="text-sm text-orange-950 font-bold leading-relaxed">Complete your bank verification to receive faster automated payouts from buyers.</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
