import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
    Target, 
    Eye, 
    Tractor, 
    BarChart2, 
    Leaf, 
    Calendar, 
    ShoppingCart, 
    Megaphone, 
    Lightbulb, 
    Heart,
    ChevronRight
} from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-substrate-50 font-sans selection:bg-nature-200 selection:text-nature-900">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-sober opacity-50 -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-nature-100/50 px-4 py-1.5 rounded-full border border-nature-200 mb-6">
            <Leaf size={14} className="text-nature-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-nature-700">Rooted in Tech</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-nature-950 tracking-tighter mb-8">
            About <span className="text-gradient">Us</span>
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-nature-800/70 font-medium leading-relaxed">
            We are dedicated to empowering farmers by providing a digital platform that connects them with the right resources, market insights, and opportunities. Our mission is to support the agricultural community by making farming smarter, more efficient, and more profitable.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Mission Card */}
          <div className="card-premium p-8 group">
            <div className="w-14 h-14 bg-nature-100 rounded-2xl flex items-center justify-center text-nature-600 mb-6 group-hover:bg-nature-600 group-hover:text-white transition-premium shadow-sm">
              <Target size={28} />
            </div>
            <h2 className="text-2xl font-black text-nature-900 mb-4 tracking-tight">Our Mission</h2>
            <p className="text-nature-800/60 font-medium leading-relaxed">
              To bridge the gap between farmers and technology by offering easy access to crop information, real-time pricing, and essential services. We aim to improve livelihoods and promote sustainable agriculture.
            </p>
          </div>

          {/* Vision Card */}
          <div className="card-premium p-8 group">
            <div className="w-14 h-14 bg-nature-100 rounded-2xl flex items-center justify-center text-nature-600 mb-6 group-hover:bg-nature-600 group-hover:text-white transition-premium shadow-sm">
              <Eye size={28} />
            </div>
            <h2 className="text-2xl font-black text-nature-900 mb-4 tracking-tight">Our Vision</h2>
            <p className="text-nature-800/60 font-medium leading-relaxed">
              We envision a future where every farmer can make informed decisions using digital tools, leading to increased productivity, fair pricing, and a stronger agricultural economy.
            </p>
          </div>

          {/* Offerings Card - Span 1/3 but detailed */}
          <div className="card-premium p-8 bg-nature-900 text-white border-none lg:row-span-2">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-nature-400 mb-6 shadow-xl border border-white/5">
              <Tractor size={28} />
            </div>
            <h2 className="text-2xl font-black mb-6 tracking-tight">What We Offer</h2>
            <ul className="space-y-4">
              {[
                { icon: <BarChart2 size={16} />, text: "Real-time crop prices" },
                { icon: <Leaf size={16} />, text: "Crop best practices" },
                { icon: <Calendar size={16} />, text: "Slot booking services" },
                { icon: <ShoppingCart size={16} />, text: "Buy/Sell Marketplace" },
                { icon: <Megaphone size={16} />, text: "Latest farming updates" }
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-premium">
                  <span className="text-nature-400">{item.icon}</span>
                  <span className="text-sm font-bold tracking-wide uppercase text-substrate-100">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Why Choose Us */}
          <div className="card-premium p-8 group">
            <div className="w-14 h-14 bg-nature-100 rounded-2xl flex items-center justify-center text-nature-600 mb-6 group-hover:bg-nature-600 group-hover:text-white transition-premium shadow-sm">
              <Lightbulb size={28} />
            </div>
            <h2 className="text-2xl font-black text-nature-900 mb-4 tracking-tight">Why Choose Us</h2>
            <p className="text-nature-800/60 font-medium leading-relaxed">
              Our platform is designed with simplicity and accessibility in mind. Whether you are a small-scale farmer or a large producer, we provide reliable, accurate, and easy-to-use tools.
            </p>
          </div>

          {/* Values Card */}
          <div className="card-premium p-8 group">
            <div className="w-14 h-14 bg-nature-100 rounded-2xl flex items-center justify-center text-nature-600 mb-6 group-hover:bg-nature-600 group-hover:text-white transition-premium shadow-sm">
              <Heart size={28} />
            </div>
            <h2 className="text-2xl font-black text-nature-900 mb-4 tracking-tight">Our Values</h2>
            <div className="grid grid-cols-1 gap-2 mt-4">
              {['Farmer-first approach', 'Transparency & Trust', 'Agri-Innovation', 'Sustainable Growth'].map((val, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-bold text-nature-700">
                  <ChevronRight size={14} className="text-nature-400" />
                  {val}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Closing Section */}
        <div className="mt-20 p-12 bg-gradient-nature rounded-[3rem] text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-white/5 skew-x-12 transform translate-x-1/2 pointer-events-none"></div>
          <p className="relative z-10 text-2xl md:text-3xl font-black text-white leading-tight max-w-4xl mx-auto">
            Together, we are building a smarter and more connected farming community. Join us in transforming agriculture for a better tomorrow.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}