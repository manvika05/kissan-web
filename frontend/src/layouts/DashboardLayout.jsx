import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Menu, Bell, Search, User, ChevronDown } from 'lucide-react';
import Input from '../components/Input';

const DashboardLayout = ({ children, role = 'farmer' }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-nature-50/50 font-sans">
      {/* Sidebar */}
      <Sidebar role={role} isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 transition-premium lg:pl-72">
        {/* Top Header Navigation */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-nature-100 h-20 md:h-24 flex items-center px-4 md:px-10 gap-6">
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-3 bg-nature-50 text-nature-600 rounded-2xl hover:bg-nature-100 transition-premium shadow-sm border border-nature-100"
          >
            <Menu size={24} />
          </button>

          {/* Quick Search - Desktop Only */}
          <div className="hidden lg:flex flex-1 max-w-xl relative group">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-300 group-focus-within:text-nature-500 transition-premium z-10" size={18} />
             <Input 
               placeholder="Search listings, orders..." 
               className="pl-12 py-3 rounded-2xl bg-nature-50 border-transparent transition-premium focus:bg-white focus:shadow-xl focus:shadow-nature-100"
             />
          </div>

          <div className="flex-1 lg:hidden">
             <h2 className="text-xl font-black text-nature-950 tracking-tight leading-none uppercase tracking-widest text-[10px]">Portal Hub</h2>
          </div>

          {/* Actions Bar */}
          <div className="flex items-center space-x-4 md:space-x-6">
             <button className="relative p-3 text-nature-400 hover:text-nature-600 hover:bg-nature-50 rounded-2xl transition-premium group">
                <Bell size={22} className="group-hover:rotate-12 transition-transform" />
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-nature-500 border-2 border-white rounded-full"></span>
             </button>
             
             <div className="h-8 w-px bg-nature-100 hidden md:block"></div>

             <div className="flex items-center space-x-3 cursor-pointer group p-1.5 pr-4 rounded-2xl hover:bg-nature-50 transition-premium">
                <div className="w-10 h-10 rounded-xl bg-nature-600 text-white flex items-center justify-center font-black shadow-lg shadow-nature-500/20 group-hover:scale-110 transition-premium">
                   {role[0].toUpperCase()}
                </div>
                <div className="hidden md:block">
                   <p className="text-xs font-black text-nature-950 leading-none mb-1">Authenticated</p>
                   <div className="flex items-center text-[10px] font-bold text-nature-400 uppercase tracking-widest leading-none">
                     <span>{role}</span>
                     <ChevronDown size={12} className="ml-1" />
                   </div>
                </div>
             </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 p-6 md:p-10 lg:p-14 mb-20 md:mb-0">
          <div className="max-w-7xl mx-auto space-y-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
