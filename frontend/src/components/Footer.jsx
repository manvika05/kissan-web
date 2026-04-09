import React from 'react';
import { Leaf, Mail, Phone, MapPin, ChevronRight, ShieldCheck, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-substrate-100 text-nature-900 pt-24 pb-12 font-sans relative overflow-hidden border-t border-nature-200">
      {/* Background Pulse & Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-nature-900/40 skew-x-12 transform translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-nature-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24">
          
          {/* Brand Info */}
          <div className="space-y-8 col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="bg-nature-600 rounded-[1rem] p-2.5 flex items-center justify-center shadow-2xl group-hover:rotate-6 transition-premium">
                <Leaf className="text-white h-7 w-7" />
              </div>
              <span className="font-black text-3xl tracking-tighter">
                Kissan<span className="text-nature-400 group-hover:text-nature-300 transition-premium">Portal</span>
              </span>
            </Link>
            <p className="text-nature-800 text-lg leading-relaxed max-w-sm font-medium">
              Empowering the agrarian sector with an atomic decentralized marketplace. Connecting national harvest nodes to direct consumer demand with premium transparency.
            </p>
            
            {/* Integrity Badge */}
            <div className="flex items-center space-x-6 p-6 bg-white/80 backdrop-blur-xl rounded-premium border border-nature-100 w-fit group hover:bg-white transition-premium shadow-2xl">
               <ShieldCheck className="text-nature-500 group-hover:scale-110 transition-premium" size={28} />
               <div>
                  <p className="text-[10px] font-black text-nature-600 uppercase tracking-widest leading-none mb-1">Network Integrity</p>
                  <p className="text-xs font-bold text-nature-900 uppercase tracking-tighter">Verified Supply Chains</p>
               </div>
            </div>
          </div>

          {/* Platform Nodes */}
          <div className="space-y-8">
            <h4 className="text-sm font-black text-nature-900 uppercase tracking-[0.3em] pl-1 relative">
              <span className="absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-nature-500"></span>
              Platform Nodes
            </h4>
            <ul className="space-y-5">
              {[
                { name: 'Harvest Marketplace', path: '/marketplace' },
                { name: 'Supply Logistics', path: '/delivery' },
                { name: 'Farmer Enrollment', path: '/signup' },
                { name: 'Global Network Stats', path: '/' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-nature-700 font-bold hover:text-nature-900 transition-premium flex items-center group/link text-[10px] uppercase tracking-widest"
                  >
                    <ChevronRight size={14} className="mr-3 text-nature-800 group-hover/link:text-nature-400 group-hover/link:translate-x-1 transition-premium" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Hub */}
          <div className="space-y-8">
            <h4 className="text-sm font-black text-nature-900 uppercase tracking-[0.3em] pl-1 relative">
              <span className="absolute -left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-nature-500"></span>
              Identity Hub
            </h4>
            <div className="space-y-6">
              {[
                { icon: <Mail size={18} />, title: "Correspondence", val: "registry@kissan.hub" },
                { icon: <Phone size={18} />, title: "Pulse Line", val: "1800-450-NODE" },
                { icon: <MapPin size={18} />, title: "Operational HQ", val: "Ludhiana Node, PB" },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="p-3 bg-white rounded-xl text-nature-600 border border-nature-100 shadow-inner">{item.icon}</div>
                  <div>
                    <p className="text-[10px] font-black text-nature-600 uppercase tracking-widest leading-none mb-1">{item.title}</p>
                    <p className="text-sm font-bold text-nature-900">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Global Footer Status Bar */}
        <div className="mt-24 pt-12 border-t border-nature-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6 text-[10px] font-black text-nature-700 uppercase tracking-widest">
            <p>&copy; 2026 Kissan Portal Hub. AES-256 Encrypted.</p>
            <div className="flex items-center space-x-6">
               <Link to="/" className="hover:text-nature-400 transition-premium">Privacy Node</Link>
               <Link to="/" className="hover:text-nature-400 transition-premium">Network Terms</Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 px-6 py-3 bg-white/80 backdrop-blur-xl rounded-2xl border border-nature-100 shadow-2xl">
             <Globe className="text-nature-500 animate-pulse" size={16} />
             <span className="text-[10px] font-black text-nature-900 uppercase tracking-widest">Connection: Stable v4.2</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
