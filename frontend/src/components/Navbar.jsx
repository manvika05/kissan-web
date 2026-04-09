import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { Menu, X, Leaf, User, ShoppingCart, LogOut } from 'lucide-react';
import Button from './Button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { userRole, logout, user } = useMockData() || {};
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const getDashboardLink = () => {
    if (userRole === 'farmer') return '/farmer/dashboard';
    if (userRole === 'admin') return '/admin';
    return null;
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Marketplace', path: '/marketplace' },
    { name: 'Delivery', path: '/delivery' },
  ];

  return (
    <nav 
      className="fixed top-0 w-full z-50 bg-substrate-50/90 backdrop-blur-xl border-b border-nature-100 shadow-sm py-2"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Premium Nature Styling */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-nature-600 rounded-[1rem] p-2 flex items-center justify-center shadow-lg shadow-nature-600/20 group-hover:rotate-6 transition-premium">
              <Leaf className="text-white h-6 w-6" />
            </div>
            <span className="font-black text-2xl tracking-tighter transition-premium text-nature-900">
              Kissan<span className="text-nature-500 group-hover:text-nature-400 transition-premium">Portal</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink 
                key={link.path}
                to={link.path} 
                className={({isActive}) => `
                  px-4 py-2 rounded-xl text-sm font-bold tracking-wide transition-premium
                  ${isActive 
                    ? 'text-nature-600 bg-nature-100/50' 
                    : `text-nature-900 hover:text-nature-600 hover:bg-substrate-100/50`
                  }
                `}
              >
                {link.name}
              </NavLink>
            ))}
            
            {/* Divider using nature tones */}
            <div className="h-6 w-px mx-4 bg-nature-200/30"></div>

            <div className="flex items-center space-x-4">
              {userRole === 'guest' || !userRole ? (
                <>
                  <Link to="/login" className="text-sm font-bold tracking-wide transition-premium text-nature-900 hover:text-nature-600">
                    Log in
                  </Link>
                  <Link to="/signup">
                    <button className="btn-nature text-xs px-6 py-2.5 shadow-xl shadow-nature-600/10">
                      Join Platform
                    </button>
                  </Link>
                </>
              ) : (
                <div className="flex items-center space-x-3">
                  {getDashboardLink() && (
                    <Link to={getDashboardLink()}>
                      <button className="px-4 py-2 text-sm font-bold transition-premium text-nature-900 hover:text-nature-600">
                        Dashboard
                      </button>
                    </Link>
                  )}
                  <button 
                    onClick={logout} 
                    className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-bold text-sm bg-red-50/80 px-4 py-2 rounded-xl border border-red-100/50 transition-premium shadow-sm"
                  >
                    <LogOut size={16} />
                    <span>Exit</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={toggleMenu}
              className={`p-2 rounded-2xl transition-premium shadow-sm ${
                isOpen ? 'bg-nature-600 text-white' : 'bg-substrate-100 text-nature-900 border border-nature-100'
              }`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav - Aligned with Substrate colors */}
      <div 
        className={`
          md:hidden absolute top-full left-0 w-full bg-substrate-50 shadow-2xl border-t border-nature-100 transition-all duration-300 ease-in-out origin-top
          ${isOpen ? 'scale-y-100 opacity-100 visible' : 'scale-y-0 opacity-0 invisible'}
        `}
      >
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 gap-2">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className="flex items-center p-4 rounded-2xl text-lg font-black text-nature-900 hover:bg-substrate-100 hover:text-nature-600 transition-premium border border-transparent hover:border-nature-100"
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="pt-6 border-t border-nature-100 space-y-4">
            {userRole === 'guest' || !userRole ? (
              <div className="grid grid-cols-1 gap-4">
                <Link to="/login" className="flex items-center justify-center p-4 rounded-premium text-nature-900 font-bold bg-substrate-100 border border-nature-100">
                  Log in
                </Link>
                <Link to="/signup">
                  <button className="btn-nature w-full py-4 text-xl shadow-2xl shadow-nature-600/20">
                    Get Started Free
                  </button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {getDashboardLink() && (
                  <Link to={getDashboardLink()} className="flex items-center p-4 rounded-premium bg-substrate-100 text-nature-900 font-bold border border-nature-100">
                    Dashboard Overview
                  </Link>
                )}
                <button 
                  onClick={logout} 
                  className="flex items-center justify-center w-full p-4 rounded-premium bg-red-50 text-red-600 font-bold border border-red-100"
                >
                  <LogOut size={20} className="mr-2" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
