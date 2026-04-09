import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { 
  BarChart3, Package, ShoppingBag, PieChart, Users, 
  Settings, LogOut, ChevronLeft, Menu, X, Leaf 
} from 'lucide-react';

const Sidebar = ({ role = 'farmer', isOpen, setIsOpen }) => {
  const { logout } = useMockData() || {};
  const navigate = useNavigate();

  const handleLogout = () => {
    logout?.();
    navigate('/login');
  };

  const navItems = role === 'farmer' ? [
    { name: 'Dashboard', icon: <BarChart3 size={20} />, path: '/farmer/dashboard' },
    { name: 'My Listings', icon: <Package size={20} />, path: '/farmer/listings' },
    { name: 'Add Crop', icon: <PieChart size={20} />, path: '/farmer/add-crop' },
    { name: 'Orders', icon: <ShoppingBag size={20} />, path: '/farmer/orders' },
  ] : [
    { name: 'Admin Hub', icon: <BarChart3 size={20} />, path: '/admin' },
    { name: 'Users', icon: <Users size={20} />, path: '/admin/users' },
    { name: 'All Orders', icon: <ShoppingBag size={20} />, path: '/admin/orders' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/admin/settings' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-nature-950/40 backdrop-blur-sm z-[60] lg:hidden animate-fade-in"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar Content */}
      <aside 
        className={`fixed inset-y-0 left-0 z-[70] w-72 bg-white border-r border-nature-100 shadow-2xl transition-premium transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full p-8">
          {/* Logo / Header */}
          <div className="flex items-center justify-between mb-12">
             <Link to="/" className="flex items-center space-x-3 group">
                <div className="bg-nature-600 rounded-2xl p-2.5 flex items-center justify-center shadow-lg shadow-nature-500/20 group-hover:scale-110 transition-premium">
                   <Leaf className="text-white h-6 w-6" />
                </div>
                <span className="font-black text-2xl tracking-tighter text-nature-950">
                  Kissan<span className="text-nature-500 group-hover:text-nature-400 transition-premium">Portal</span>
                </span>
             </Link>
             <button onClick={() => setIsOpen(false)} className="lg:hidden p-2 text-nature-400 hover:text-nature-600 hover:bg-nature-50 rounded-xl transition-premium">
                <X size={24} />
             </button>
          </div>

          {/* User Info Mock */}
          <div className="mb-10 p-6 bg-nature-50 rounded-[2rem] border border-nature-100 flex items-center space-x-4">
             <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-nature-600 font-black text-xl border border-nature-100 uppercase">
                {role[0]}
             </div>
             <div>
                <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-1">Authenticated {role}</p>
                <p className="text-sm font-black text-nature-900">Verified User</p>
             </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            <p className="text-[10px] font-black text-nature-400 uppercase tracking-[0.2em] mb-4 ml-4">Main Management</p>
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center space-x-4 px-6 py-4 rounded-2xl text-base font-black transition-premium group
                  ${isActive 
                    ? 'bg-nature-600 text-white shadow-xl shadow-nature-600/20 translate-x-2' 
                    : 'text-nature-900 hover:bg-nature-50 hover:text-nature-600 bg-transparent'}
                `}
              >
                <div className="transition-premium group-hover:scale-110">{item.icon}</div>
                <span>{item.name}</span>
                {/* Active Indicator Bar */}
                <div className={`ml-auto w-1.5 h-1.5 rounded-full bg-white opacity-0 transition-opacity ${item.path === window.location.pathname ? 'opacity-100' : ''}`}></div>
              </NavLink>
            ))}
          </nav>

          {/* Footer Navigation */}
          <div className="pt-8 border-t border-nature-50 space-y-2">
            <button className="flex items-center space-x-4 px-6 py-4 w-full rounded-2xl text-nature-900 font-bold hover:bg-nature-50 transition-premium">
              <Settings size={20} />
              <span>Settings</span>
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center space-x-4 px-6 py-4 w-full rounded-2xl text-red-500 font-black hover:bg-red-50 transition-premium"
            >
              <LogOut size={20} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
