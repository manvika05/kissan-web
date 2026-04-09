import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, BarChart3, Leaf, ChevronRight, Play } from 'lucide-react';
import Button from '../components/Button';
import heroBg from '../assets/images/hero-bg.jpg';

const Home = () => {
  return (
    <div className="flex flex-col w-full font-sans bg-substrate-50 transition-premium">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden py-24 md:py-0">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Paddy Field" 
            className="w-full h-full object-cover scale-105 opacity-90"
          />
          {/* Overlay using your Nature palette */}
          <div className="absolute inset-0 bg-gradient-to-r from-nature-900/90 via-nature-800/60 to-transparent"></div>
          <div className="absolute inset-0 bg-nature-900/20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center space-x-3 glass px-5 py-2.5 rounded-2xl border border-white/40 text-nature-900 font-bold text-xs uppercase tracking-widest shadow-xl">
              <Leaf size={16} className="text-nature-600" />
              <span>Direct Farmer-to-Buyer Marketplace</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-tighter text-white">
              Sell Crops <br />
              <span className="text-nature-300">Nationwide</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-substrate-50/90 font-medium leading-relaxed max-w-2xl">
              Empowering farmers with fair prices and global reach while providing buyers with fresh, high-quality agricultural products directly from the source.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 pt-6 w-full sm:w-auto">
              <Link to="/signup" className="w-full sm:w-auto">
                <button className="btn-nature w-full sm:w-auto px-12 py-5 text-xl shadow-2xl shadow-nature-900/20">
                  Join as Farmer
                </button>
              </Link>
              <Link to="/marketplace" className="w-full sm:w-auto flex items-center group">
                <div className="w-14 h-14 rounded-full glass border border-white/40 flex items-center justify-center mr-4 group-hover:bg-nature-600 group-hover:border-nature-500 transition-premium shadow-xl">
                   <Play size={20} fill="white" className="text-white ml-1 group-hover:fill-white" />
                </div>
                <span className="text-white font-bold text-lg tracking-tight group-hover:text-nature-300 transition-premium">Browse Crops</span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Accent with Nature-500 */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-nature-500/20 rounded-full blur-[100px] pointer-events-none"></div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 md:py-32 bg-substrate-100 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-nature-100/50 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl md:text-6xl font-black text-nature-900 tracking-tighter leading-tight">
                Simplified <span className="text-gradient">Trade</span> for Everyone
              </h2>
              <p className="text-xl text-nature-800/70 font-medium">
                A simple, transparent process designed to benefit both farmers and buyers at every step.
              </p>
            </div>
            <Link to="/marketplace">
              <button className="px-8 py-4 rounded-2xl border-2 border-nature-200 text-nature-900 font-bold text-sm uppercase tracking-widest hover:bg-nature-600 hover:text-white hover:border-nature-600 transition-premium flex items-center">
                Explore Market <ChevronRight size={18} className="ml-2" />
              </button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                step: "01",
                title: "List Crops", 
                desc: "Farmers list their produce with details on quantity, price, and quality certifications via our mobile-first portal.",
                icon: <BarChart3 className="text-white" size={32} />,
                color: 'bg-nature-500'
              },
              { 
                step: "02",
                title: "Get Orders", 
                desc: "Buyers browse the real-time marketplace and place orders directly. Negotiate and confirm in one click.",
                icon: <ShieldCheck className="text-white" size={32} />,
                color: 'bg-nature-600'
              },
              { 
                step: "03",
                title: "Deliver Produce", 
                desc: "Deliver yourself or use our temperature-controlled integrated logistics for hassle-free distribution.",
                icon: <Truck className="text-white" size={32} />,
                color: 'bg-nature-800'
              }
            ].map((item, idx) => (
              <div key={idx} className="card-premium p-10 group relative">
                <div className="absolute top-2 right-10 text-8xl font-black text-nature-900/5 group-hover:text-nature-600/10 transition-premium">
                  {item.step}
                </div>
                <div className={`${item.color} w-20 h-20 rounded-[1.25rem] flex items-center justify-center shadow-xl mb-10 group-hover:rotate-6 transition-premium`}>
                  {item.icon}
                </div>
                <h3 className="text-3xl font-black text-nature-900 mb-4 tracking-tight">{item.title}</h3>
                <p className="text-lg text-nature-800/60 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Split Feature Section */}
      <section className="py-24 md:py-32 bg-substrate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <div className="relative group">
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-square border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2000&auto=format&fit=crop" 
                  alt="Agriculture Tech" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nature-900/40 to-transparent"></div>
                
                {/* Floating Stat Widget */}
                <div className="absolute bottom-10 left-10 p-6 glass rounded-premium border border-white/40 shadow-2xl space-y-2 max-w-[240px]">
                   <div className="flex items-center space-x-3 mb-2">
                      <div className="w-10 h-10 bg-nature-600 text-white rounded-xl flex items-center justify-center shadow-lg">
                        <BarChart3 size={20} />
                      </div>
                      <span className="text-nature-900 font-black uppercase tracking-widest text-[10px]">Market Stats</span>
                   </div>
                   <p className="text-xs text-nature-800 font-bold leading-tight">Farmer income increased by avg. 24.5% using Kissan Portal.</p>
                </div>
              </div>
              
              <div className="absolute -top-12 -left-12 w-32 h-32 bg-nature-200/30 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-nature-400/20 rounded-full blur-3xl"></div>
            </div>

            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-5xl md:text-6xl font-black text-nature-900 leading-[1.1] tracking-tighter">
                  Everything you need to <span className="text-gradient">Grow Digitally</span>
                </h2>
                <p className="text-xl text-nature-800/60 font-medium leading-relaxed max-w-xl">
                  Built specifically for the dynamic agricultural ecosystem, our platform handles the complex parts so you can focus on quality.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {[
                  { title: "Global Reach", desc: "Access premium buyers across India from your farm.", color: 'bg-nature-400' },
                  { title: "Smart Logistics", desc: "Temperature controlled and standard transport.", color: 'bg-nature-500' },
                  { title: "Direct Pricing", desc: "Set your prices based on live market insights.", color: 'bg-nature-600' },
                  { title: "Instant Payouts", desc: "Guaranteed escrow payments once delivery is confirmed.", color: 'bg-nature-700' }
                ].map((feat, idx) => (
                  <div key={idx} className="flex flex-col space-y-3 p-4 rounded-2xl hover:bg-substrate-100 transition-premium">
                    <div className="flex items-center space-x-3">
                       <div className={`w-3 h-3 rounded-full ${feat.color}`}></div>
                       <h4 className="font-black text-nature-900 text-lg tracking-tight">{feat.title}</h4>
                    </div>
                    <p className="text-sm text-nature-800/70 font-medium leading-relaxed">{feat.desc}</p>
                  </div>
                ))}
              </div>
              
              <div className="pt-8">
                <Link to="/marketplace">
                  <button className="btn-nature px-12 py-5 shadow-xl shadow-nature-600/20">
                    Connect with Producers
                  </button>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Full-width CTA Section */}
      <section className="py-24 bg-substrate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-nature rounded-[3rem] px-10 py-20 md:p-24 text-center md:text-left overflow-hidden shadow-2xl">
            {/* Geometric Overlay */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 transform translate-x-1/3 pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
               <div className="flex-1 space-y-6">
                  <h2 className="text-4xl md:text-7xl font-black text-white leading-tight tracking-tighter">
                    Join the <span className="text-substrate-50">Agricultural</span> <br /> Revolution
                  </h2>
                  <p className="text-xl text-substrate-100/80 max-w-xl font-medium">
                    Thousands of farmers and buyers are already building a better future together. Start your journey today.
                  </p>
               </div>
               <div className="flex flex-col items-center gap-4">
                  <Link to="/signup">
                    <button className="bg-white text-nature-900 px-16 py-6 text-2xl font-black rounded-premium hover:bg-substrate-100 transition-premium shadow-3xl w-full sm:w-auto">
                      Get Started Today
                    </button>
                  </Link>
                  <p className="text-nature-200 font-bold uppercase tracking-widest text-[10px] opacity-80">Free and Secure Sign Up</p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;