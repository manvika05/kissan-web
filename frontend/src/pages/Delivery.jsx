import React, { useState } from 'react';
import { Truck, MapPin, Package, IndianRupee, Info, Search, ShieldCheck, History, ArrowRight, Loader2, Leaf } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { useMockData } from '../context/MockDataContext';

const Delivery = () => {
  const { calculateDelivery } = useMockData() || {};
  const [formData, setFormData] = useState({
    pickup: '',
    destination: '',
    quantity: '',
    unit: 'kg'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate calculation pulse
    setTimeout(() => {
      const distance = Math.floor(Math.random() * 800 + 50);
      const cost = calculateDelivery?.(distance, parseFloat(formData.quantity), formData.unit) || 0;
      
      setResult({
        distance,
        basePrice: 50,
        distanceCost: distance * 12,
        weightCost: formData.unit === 'quintal' ? formData.quantity * 1.5 : formData.quantity * 0.2,
        total: cost
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="bg-nature-50/30 min-h-screen pt-32 pb-24 font-sans animate-fade-in px-4 lg:px-8 selection:bg-nature-500 selection:text-white">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mb-20 space-y-8">
          <div className="inline-flex items-center space-x-3 bg-white px-5 py-2.5 rounded-2xl text-nature-900 font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl border border-nature-200">
            <Truck size={16} className="text-nature-600" />
            <span>Kissan Global Logistics Network</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-nature-950 tracking-tighter leading-none animate-slide-up">
            Logistics <span className="text-nature-600">Estimator</span>
          </h1>
          <p className="text-xl md:text-2xl text-nature-700/60 font-medium leading-relaxed max-w-2xl mx-auto animate-slide-up animation-delay-200">
            Real-time supply chain valuation for nationwide agricultural distribution. Secure atomic logistics nodes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full max-w-6xl items-start">
          
          {/* Calculator Hub Area */}
          <div className="space-y-12 animate-slide-up animation-delay-300">
            <div className="bg-white rounded-[3.5rem] p-10 md:p-14 shadow-sm border border-nature-50 relative overflow-hidden group hover:shadow-3xl transition-premium">
              <div className="absolute top-0 right-0 w-32 h-32 bg-nature-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-[2s]"></div>
              
              <form onSubmit={handleCalculate} className="space-y-10 relative z-10">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 bg-nature-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg group-hover:rotate-6 transition-premium">
                     <Search size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-nature-950 tracking-tight leading-none uppercase tracking-widest text-[10px]">Registry Input</h3>
                </div>

                <div className="space-y-8">
                   <div className="relative group/input">
                      <MapPin className="absolute left-5 top-11 text-nature-300 group-focus-within/input:text-nature-600 transition-premium z-10" size={20} />
                      <Input 
                        label="Source Origin" 
                        placeholder="e.g. Ludhiana, Punjab" 
                        required 
                        className="pl-14 py-4 rounded-[1.5rem] bg-nature-50 border-transparent text-lg font-black"
                        value={formData.pickup}
                        onChange={(e) => setFormData({...formData, pickup: e.target.value})}
                      />
                   </div>
                   
                   <div className="relative group/input">
                      <div className="absolute left-7 h-10 w-px border-l-2 border-dashed border-nature-100 -top-5 -z-10 group-focus-within/input:border-nature-300 transition-premium"></div>
                      <MapPin className="absolute left-5 top-11 text-nature-600 group-focus-within/input:text-nature-500 transition-premium z-10" size={20} />
                      <Input 
                        label="Target Destination" 
                        placeholder="e.g. Bangalore, KA" 
                        required 
                        className="pl-14 py-4 rounded-[1.5rem] bg-nature-50 border-transparent text-lg font-black"
                        value={formData.destination}
                        onChange={(e) => setFormData({...formData, destination: e.target.value})}
                      />
                   </div>

                   <div className="flex flex-col sm:flex-row gap-6">
                      <div className="flex-1 space-y-2">
                         <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Harvest Mass</label>
                         <div className="relative group/input">
                            <Package className="absolute left-5 top-1/2 -translate-y-1/2 text-nature-300 group-focus-within/input:text-nature-600 transition-premium z-10" size={20} />
                            <Input 
                              type="number" 
                              placeholder="0.00" 
                              required 
                              className="pl-14 py-4 rounded-[1.5rem] bg-nature-50 border-transparent text-lg font-black"
                              value={formData.quantity}
                              onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                            />
                         </div>
                      </div>
                      <div className="w-full sm:w-40 space-y-2">
                        <label className="text-[10px] font-black text-nature-700 uppercase tracking-widest ml-1">Metrics</label>
                        <select 
                          className="w-full bg-white text-nature-900 border border-nature-200 rounded-[1.5rem] px-6 py-4 text-base font-black appearance-none focus:outline-none focus:ring-4 focus:ring-nature-500/20 shadow-xl transition-premium"
                          value={formData.unit}
                          onChange={(e) => setFormData({...formData, unit: e.target.value})}
                        >
                          <option value="kg" className="text-nature-900 bg-white">kilograms</option>
                          <option value="quintal" className="text-nature-900 bg-white">quintals</option>
                          <option value="ton" className="text-nature-900 bg-white">tonnes</option>
                        </select>
                      </div>
                   </div>
                </div>

                <div className="pt-6">
                   <Button 
                     type="submit" 
                     variant="primary" 
                     fullWidth 
                     size="lg" 
                     disabled={loading}
                     className="py-6 rounded-[2rem] text-xl font-black bg-nature-600 hover:bg-nature-700 shadow-3xl shadow-nature-600/30 group/btn"
                   >
                     {loading ? (
                       <div className="flex items-center space-x-3">
                          <Loader2 className="animate-spin" size={24} />
                          <span>Simulating Routes...</span>
                       </div>
                     ) : (
                       <span className="flex items-center justify-center">
                          Generate Valuation <ArrowRight size={24} className="ml-3 group-hover/btn:translate-x-2 transition-premium" />
                       </span>
                     )}
                   </Button>
                </div>
              </form>
            </div>

            <div className="grid grid-cols-2 gap-8 animate-slide-up animation-delay-400">
               <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white shadow-sm flex items-center space-x-5 group hover:bg-white transition-premium">
                  <div className="bg-nature-50 p-4 rounded-2xl text-nature-600 group-hover:scale-110 transition-premium shadow-inner border border-nature-100"><History size={24} /></div>
                  <div>
                    <h4 className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-1">Active Nodes</h4>
                    <p className="text-2xl font-black text-nature-950 tabular-nums tracking-tighter">4,500+</p>
                  </div>
               </div>
               <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white shadow-sm flex items-center space-x-5 group hover:bg-white transition-premium">
                  <div className="bg-nature-50 p-4 rounded-2xl text-nature-600 group-hover:scale-110 transition-premium shadow-inner border border-nature-100"><ShieldCheck size={24} /></div>
                  <div>
                    <h4 className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-1">Insured Net</h4>
                    <p className="text-2xl font-black text-nature-950 tabular-nums tracking-tighter">100%</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Results Analytics Sidebar */}
          <div className="flex flex-col space-y-10 animate-slide-up animation-delay-500">
            {result ? (
              <div className="bg-white rounded-[4rem] p-12 lg:p-16 shadow-3xl shadow-nature-100/50 border border-nature-50 space-y-12 relative overflow-hidden group">
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-nature-500/5 rounded-full blur-[100px] pointer-events-none group-hover:scale-150 transition-transform duration-[2s]"></div>
                
                <div className="text-center space-y-3 relative z-10">
                  <div className="inline-flex px-4 py-1.5 bg-nature-50 text-nature-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-nature-100 shadow-sm mb-4">
                     Quotation Active / 24h
                  </div>
                  <h3 className="text-3xl font-black text-nature-950 tracking-tighter leading-none uppercase tracking-widest text-[10px]">Supply Surcharge Result</h3>
                  <p className="text-nature-300 font-bold tracking-widest uppercase text-[10px]">NET-QUOTE-#{Math.floor(Math.random() * 900000 + 100000)}</p>
                </div>

                <div className="flex items-center justify-center py-6 relative z-10">
                   <div className="text-center">
                      <div className="flex items-center text-7xl font-black text-nature-600 tracking-tighter tabular-nums drop-shadow-sm selection:bg-nature-500 selection:text-white">
                         <IndianRupee size={48} strokeWidth={3} className="text-nature-400 mr-2" />
                         <span>{Math.round(result.total).toLocaleString()}</span>
                      </div>
                      <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mt-4">Estimated Total Cost</p>
                   </div>
                </div>

                <div className="space-y-6 pt-6 relative z-10 border-t border-nature-50">
                   <div className="grid grid-cols-1 gap-4">
                      {[
                        { label: 'Base Node Access', val: `₹${result.basePrice}` },
                        { label: `Distance (${result.distance} km Pulse)`, val: `₹${result.distanceCost.toLocaleString()}` },
                        { label: 'Mass-to-Load Factor', val: `₹${Math.round(result.weightCost).toLocaleString()}` }
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center bg-nature-50/50 p-6 rounded-[1.5rem] border border-nature-100 group-hover:bg-white transition-premium">
                           <span className="text-[10px] font-black text-nature-400 uppercase tracking-widest">{item.label}</span>
                           <span className="text-lg font-black text-nature-950">{item.val}</span>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="p-10 bg-nature-950 rounded-[3rem] text-white space-y-8 relative overflow-hidden shadow-2xl">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-nature-500/10 rounded-full blur-2xl"></div>
                   <div className="flex items-center space-x-4 relative z-10">
                      <div className="w-10 h-10 bg-nature-500 rounded-xl flex items-center justify-center text-white shadow-xl">
                        <Info size={20} />
                      </div>
                      <p className="text-xs font-bold leading-relaxed text-nature-200">
                         This estimation uses cold-chain parameters. Cost may fluctuate based on peak energy demand.
                      </p>
                   </div>
                   <Button variant="primary" fullWidth className="bg-nature-500 hover:bg-nature-400 py-5 rounded-[1.5rem] font-black text-base shadow-2xl shadow-nature-950/20 relative z-10 md:text-lg">
                      Commit Node Slot
                   </Button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-16 bg-white rounded-[4rem] border-4 border-nature-100 border-dashed animate-pulse-slow group">
                 <div className="w-32 h-32 bg-nature-50 rounded-full flex items-center justify-center text-nature-200 mb-8 shadow-inner group-hover:scale-110 transition-premium">
                    <Truck size={64} strokeWidth={1} />
                 </div>
                 <h3 className="text-3xl font-black text-nature-200 tracking-tighter uppercase tracking-widest text-sm">Awaiting Registry</h3>
                 <p className="text-nature-400 font-bold mt-4 max-w-sm text-lg leading-relaxed px-4">
                    Enter source and destination nodes on the left to initialize supply chain valuation.
                 </p>
              </div>
            )}
            
            <div className="p-10 bg-nature-50 rounded-[3rem] border border-nature-100 flex items-start space-x-6 animate-slide-up group hover:bg-white transition-premium shadow-sm hover:shadow-xl">
               <div className="bg-white p-4 rounded-2xl text-nature-600 shadow-xl border border-nature-50 group-hover:rotate-6 transition-premium flex-shrink-0">
                  <Leaf size={24} />
               </div>
               <div>
                  <h5 className="font-black text-nature-950 text-xl tracking-tight leading-none mb-2">Perishable Guaranteed</h5>
                  <p className="text-sm text-nature-700/60 font-medium leading-relaxed">
                    Integrated climate control nodes ensure crop integrity for journeys exceeding 1,500km. Real-time temperature logs provided.
                  </p>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Delivery;
