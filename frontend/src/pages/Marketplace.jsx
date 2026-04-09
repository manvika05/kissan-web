import React, { useState } from 'react';
import { useMockData } from '../context/MockDataContext';
import { 
  Search, SlidersHorizontal, MapPin, IndianRupee, Layers, 
  LayoutGrid, List, ChevronDown, Filter, X, ChevronRight
} from 'lucide-react';
import CropCard from '../components/CropCard';
import Input from '../components/Input';
import Button from '../components/Button';

const Marketplace = () => {
  const { crops = [] } = useMockData() || {};
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  
  const categories = ['All', 'Grains', 'Vegetables', 'Fruits', 'Spices'];

  const filteredCrops = crops.filter(crop => 
    (crop.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crop.location?.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (activeFilter === 'All' || crop.category === activeFilter) // Category mock check
  );

  return (
    <div className="bg-nature-50/50 min-h-screen pb-24 font-sans animate-fade-in">
      {/* Search Header */}
      <div className="bg-substrate-100 border-b border-nature-200 shadow-2xl relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
        {/* Abstract Background */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-nature-100/70 -skew-x-12 transform translate-x-32 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-nature-200/20 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left">
          <div className="max-w-3xl space-y-8">
            <h1 className="text-4xl md:text-7xl font-black text-nature-950 tracking-tighter leading-none animate-slide-up">
              Live <span className="text-nature-600">Marketplace</span>
            </h1>
            <p className="text-xl text-nature-800 font-medium max-w-xl animate-slide-up animation-delay-200 leading-relaxed">
              Real-time offers directly from verified local producers. Transparent pricing, secure logistics, and fresh harvests.
            </p>
            
            <div className="flex flex-col md:flex-row gap-4 pt-4 animate-slide-up animation-delay-300">
              <div className="flex-1 relative group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-nature-600 group-focus-within:text-nature-700 transition-premium z-10" size={24} />
                <Input 
                  placeholder="Search by crop, farmer, or city..." 
                  className="pl-14 py-5 h-full text-lg shadow-3xl shadow-nature-950/40 rounded-2xl bg-white border-nature-100 placeholder:text-gray-400 font-bold"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="primary" size="lg" className="px-12 py-5 h-full rounded-2xl shadow-2xl shadow-nature-500/30 font-black text-lg">
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-20">
        
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden flex items-center justify-between mb-8">
           <h2 className="text-2xl font-black text-nature-950 tracking-tight">Market Listings</h2>
           <button 
             onClick={() => setShowFilters(true)}
             className="flex items-center space-x-2 bg-nature-100 text-nature-900 px-5 py-3 rounded-2xl font-black text-sm uppercase tracking-widest active:scale-95 transition-all shadow-sm"
           >
              <SlidersHorizontal size={18} />
              <span>Filter</span>
           </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar Filters - Desktop & Drawer */}
          <aside 
            className={`
              w-full lg:w-80 space-y-8 flex-shrink-0 lg:block
              ${showFilters ? 'fixed inset-0 z-[60] bg-white p-8 animate-fade-in' : 'hidden'}
              lg:relative lg:bg-transparent lg:p-0 lg:z-10
            `}
          >
            {/* Close button for mobile filter */}
            <button 
              onClick={() => setShowFilters(false)}
              className="lg:hidden absolute top-8 right-8 p-3 bg-nature-50 text-nature-900 rounded-2xl"
            >
              <X size={24} />
            </button>

            <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-nature-100 lg:shadow-sm border border-nature-100 space-y-10">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="text-2xl font-black text-nature-950 tracking-tight">Refine Results</h3>
                 <Filter size={20} className="text-nature-600 hidden lg:block" />
              </div>

              {/* Categories */}
              <div className="space-y-6">
                <p className="text-[10px] font-black text-nature-700 uppercase tracking-[0.2em] ml-1">Crop Categories</p>
                <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setActiveFilter(cat); if(showFilters) setShowFilters(false); }}
                      className={`
                        px-6 py-4 rounded-2xl text-base font-black text-left transition-premium flex items-center justify-between
                        ${activeFilter === cat 
                          ? 'bg-nature-600 text-white shadow-xl shadow-nature-600/20 translate-x-2' 
                          : 'text-nature-900 hover:bg-nature-50 hover:text-nature-700 bg-nature-50/50'}
                      `}
                    >
                      <span>{cat}</span>
                      {activeFilter === cat && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-6 pt-10 border-t border-nature-50">
                <p className="text-[10px] font-black text-nature-700 uppercase tracking-[0.2em] ml-1">Price per Unit (₹)</p>
                <div className="space-y-6">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-nature-700 ml-1">Min</label>
                        <Input placeholder="0" type="number" className="text-lg py-4 rounded-2xl bg-nature-50 border-transparent font-black" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold text-nature-700 ml-1">Max</label>
                         <Input placeholder="10k" type="number" className="text-lg py-4 rounded-2xl bg-nature-50 border-transparent font-black" />
                      </div>
                   </div>
                   <Button variant="primary" fullWidth size="lg" className="rounded-2xl py-4 font-black text-xs uppercase tracking-widest shadow-xl shadow-nature-500/20">
                     Update Price View
                   </Button>
                </div>
              </div>

              {/* Location Selector */}
              <div className="space-y-6 pt-10 border-t border-nature-50">
                <p className="text-[10px] font-black text-nature-700 uppercase tracking-[0.2em] ml-1">Harvest Region</p>
                <div className="relative group">
                  <select className="w-full bg-nature-50 border border-transparent rounded-2xl px-6 py-4 text-base font-black text-nature-950 appearance-none focus:outline-none focus:ring-4 focus:ring-nature-500/10 cursor-pointer group-hover:bg-nature-100 transition-premium">
                    <option>All of India</option>
                    <option>Punjab & North</option>
                    <option>South Region</option>
                    <option>Western States</option>
                    <option>Himalayan Belt</option>
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-nature-600 pointer-events-none group-focus-within:rotate-180 transition-premium" size={24} />
                </div>
              </div>
            </div>

            {/* Assistance Card */}
            <div className="bg-substrate-100 rounded-[3rem] p-10 text-nature-900 relative overflow-hidden shadow-3xl shadow-nature-200/40 border border-nature-200">
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-nature-500/20 rounded-full blur-3xl"></div>
               <h4 className="text-2xl font-black mb-4 relative z-10 leading-tight text-nature-950">Professional <br /> Sourcing?</h4>
               <p className="text-nature-800 text-sm leading-relaxed mb-8 font-medium relative z-10">
                 Connect with our wholesale desk for bulk procurement and verified cold-chain support.
               </p>
               <Button variant="primary" fullWidth className="bg-nature-700 hover:bg-nature-800 relative z-10 rounded-2xl py-4 font-black text-white">
                 Talk to Experts
               </Button>
            </div>
          </aside>

          {/* Product Grid Area */}
          <main className="flex-1 space-y-12">
            
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden">
               <div className="animate-slide-up text-center sm:text-left">
                  <h2 className="text-3xl md:text-4xl font-black text-nature-950 tracking-tighter">
                    {filteredCrops.length} <span className="text-nature-600">Harvests</span>
                  </h2>
                  <p className="text-sm font-bold text-nature-700 uppercase tracking-widest mt-1">Available for immediate delivery</p>
               </div>
               <div className="flex items-center space-x-3 p-2 bg-white rounded-3xl shadow-2xl shadow-nature-100 border border-nature-50 animate-slide-up animation-delay-200">
                  <div className="px-4 py-2 border-r border-nature-50">
                     <span className="text-[10px] font-black text-nature-700 uppercase tracking-widest">Layout</span>
                  </div>
                  <button className="p-3 rounded-2xl bg-nature-600 text-white shadow-xl shadow-nature-600/20"><LayoutGrid size={22} /></button>
                  <button className="p-3 rounded-2xl text-nature-600 hover:bg-nature-50 hover:text-nature-800 transition-premium"><List size={22} /></button>
               </div>
            </div>

            {/* Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-10">
               {filteredCrops.map((crop, idx) => (
                 <div key={crop.id} className={`animate-slide-up`} style={{ animationDelay: `${idx * 100}ms` }}>
                    <CropCard crop={crop} />
                 </div>
               ))}
               
               {filteredCrops.length === 0 && (
                 <div className="col-span-full py-40 text-center space-y-8 bg-white rounded-[4rem] border border-dashed border-nature-200 animate-fade-in overflow-hidden relative">
                   <div className="absolute top-0 left-0 w-full h-full bg-nature-500/5 pointer-events-none"></div>
                   <div className="w-32 h-32 bg-nature-50 rounded-full flex items-center justify-center mx-auto text-nature-200 shadow-inner">
                      <Search size={56} />
                   </div>
                   <div className="space-y-4 max-w-md mx-auto px-6 relative z-10">
                      <h3 className="text-3xl font-black text-nature-950 tracking-tight leading-none">No matching crops</h3>
                      <p className="text-lg text-nature-800 font-medium leading-relaxed">
                        Try adjusting your search terms or exploring a different category to find what you need.
                      </p>
                      <Button variant="ghost" onClick={() => { setSearchTerm(''); setActiveFilter('All'); }} className="text-nature-600 font-black flex items-center mx-auto hover:bg-nature-50 px-10 py-4 py-4 rounded-2xl">
                        Reset All Tools
                      </Button>
                   </div>
                 </div>
               )}
            </div>
            
            {/* Pagination Refined */}
            {filteredCrops.length > 0 && (
              <div className="flex justify-center mt-20 animate-slide-up animation-delay-500">
                <div className="flex items-center space-x-3 bg-white p-3 rounded-[2rem] shadow-2xl shadow-nature-100 border border-nature-50">
                    <button className="w-14 h-14 flex items-center justify-center rounded-2xl bg-nature-600 text-white font-black shadow-2xl shadow-nature-600/30 text-xl">1</button>
                    {[2, 3].map(n => (
                      <button key={n} className="w-14 h-14 flex items-center justify-center rounded-2xl text-nature-950 font-black hover:bg-nature-50 hover:text-nature-600 transition-premium text-xl">
                        {n}
                      </button>
                    ))}
                    <div className="px-2 text-nature-700 font-bold tracking-widest uppercase text-xs">Page / 08</div>
                    <button className="w-14 h-14 flex items-center justify-center rounded-2xl bg-nature-50 text-nature-600 font-black hover:bg-nature-100 transition-premium shadow-sm">
                       <ChevronRight size={24} />
                    </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;
