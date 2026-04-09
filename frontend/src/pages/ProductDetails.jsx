import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { 
  ArrowLeft, ShoppingBag, MapPin, IndianRupee, ShieldCheck, 
  Truck, Star, Info, ChevronRight, Package, User, CheckCircle, Leaf
} from 'lucide-react';
import Button from '../components/Button';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { crops = [] } = useMockData() || {};
  const [quantity, setQuantity] = useState(1);
  
  const crop = crops.find((c) => String(c.id) === String(id));

  if (!crop) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-8 animate-fade-in text-center px-6">
        <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center shadow-inner">
           <Info size={48} />
        </div>
        <div className="space-y-4 max-w-sm">
           <h2 className="text-4xl font-black text-nature-950 tracking-tighter">Product Not Found</h2>
           <p className="text-lg text-nature-700/60 font-medium leading-relaxed">The harvest listing you are looking for might have been sold or removed from the marketplace.</p>
        </div>
        <Button variant="primary" size="lg" onClick={() => navigate('/marketplace')} className="rounded-2xl px-12 py-5 font-black text-xl shadow-2xl shadow-nature-500/20">
           Back to Marketplace
        </Button>
      </div>
    );
  }

  const totalPrice = crop.price * quantity;

  return (
    <div className="bg-nature-50/30 min-h-screen pt-32 pb-24 font-sans animate-fade-in selection:bg-nature-500 selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs & Back */}
        <div className="flex items-center justify-between mb-12">
           <button 
             onClick={() => navigate(-1)} 
             className="flex items-center space-x-3 text-nature-600 hover:text-nature-950 transition-premium group"
           >
             <div className="p-3 bg-white rounded-2xl shadow-sm border border-nature-100 group-hover:-translate-x-1 transition-premium">
                <ArrowLeft size={20} />
             </div>
             <span className="font-black text-xs uppercase tracking-widest px-1">Back to Listings</span>
           </button>
           <div className="hidden md:flex items-center space-x-4 text-[10px] font-black text-nature-400 uppercase tracking-widest">
              <span>Market</span>
              <ChevronRight size={14} />
              <span>{crop.category || 'Grains'}</span>
              <ChevronRight size={14} />
              <span className="text-nature-600">Product Archive</span>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Visual Showcase */}
          <div className="space-y-10 group">
            <div className="relative aspect-square md:aspect-[4/5] rounded-[4rem] overflow-hidden shadow-3xl shadow-nature-100 border-8 border-white group-hover:shadow-nature-200 transition-premium">
              <img 
                src={crop.image || `https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1200&auto=format&fit=crop`} 
                alt={crop.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-nature-950/40 to-transparent pointer-events-none"></div>
              
              {/* Badge Display */}
              <div className="absolute top-10 left-10 flex flex-col gap-3">
                 <div className="bg-white/95 backdrop-blur-md px-6 py-2 rounded-2xl text-[10px] font-black text-nature-950 uppercase tracking-widest shadow-2xl border border-white/20">
                    Direct Harvest
                 </div>
                 {crop.deliveryType === 'Platform Delivery' && (
                   <div className="bg-nature-600 px-6 py-2 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest shadow-2xl flex items-center">
                      <ShieldCheck size={14} className="mr-2" />
                      Portal Verified
                   </div>
                 )}
              </div>
            </div>

            {/* Quality Indicators */}
            <div className="grid grid-cols-3 gap-6">
               {[
                 { label: 'Organic Cert.', val: 'Grade A+', icon: <Leaf size={16} /> },
                 { label: 'Moisture', val: '12% Avg.', icon: <Info size={16} /> },
                 { label: 'Purity', val: '99.9%', icon: <Star size={16} /> },
               ].map((idx, i) => (
                 <div key={i} className="bg-white p-6 rounded-[2rem] border border-nature-50 shadow-sm text-center space-y-2 hover:shadow-xl transition-premium">
                    <div className="text-nature-400 mx-auto w-fit mb-2">{idx.icon}</div>
                    <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none tracking-tighter">{idx.label}</p>
                    <p className="text-sm font-black text-nature-950">{idx.val}</p>
                 </div>
               ))}
            </div>
          </div>

          {/* Configuration & Meta */}
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="space-y-2">
                 <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-nature-500 animate-pulse-slow"></div>
                    <span className="text-[10px] font-black text-nature-500 uppercase tracking-widest">Available Now</span>
                 </div>
                 <h1 className="text-5xl md:text-7xl font-black text-nature-950 tracking-tighter leading-none mb-4">
                   {crop.name}
                 </h1>
                 <div className="flex items-center text-xl text-nature-700/60 font-medium">
                    <MapPin size={20} className="mr-2 text-nature-400" />
                    <span>Harvested in {crop.location}, India</span>
                 </div>
              </div>

              <div className="p-8 bg-white rounded-[3rem] shadow-sm border border-nature-50 flex items-center justify-between">
                 <div className="space-y-1">
                    <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-1">Market Valuation</p>
                    <div className="flex items-center text-4xl font-black text-nature-950 tracking-tighter tabular-nums">
                       <IndianRupee size={28} strokeWidth={3} className="text-nature-500 mr-1" />
                       <span>{crop.price}</span>
                       <span className="text-lg font-bold text-nature-300 ml-2 tracking-normal">/ {crop.unit}</span>
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-1">Net Stock</p>
                    <p className="text-2xl font-black text-nature-950 tracking-tight">{crop.quantity} {crop.unit}</p>
                 </div>
              </div>
            </div>

            {/* Farmer Profile Card */}
            <div className="bg-nature-50 p-8 rounded-[3rem] border border-nature-100 flex items-center space-x-6 group hover:bg-white transition-premium cursor-pointer shadow-sm hover:shadow-xl">
               <div className="w-16 h-16 rounded-[1.5rem] bg-white text-nature-600 flex items-center justify-center font-black text-2xl shadow-xl group-hover:scale-110 transition-premium border border-nature-50">
                  {crop.farmerName?.[0] || 'F'}
               </div>
               <div className="flex-1">
                  <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-1 shadow-sm w-fit px-2 py-0.5 bg-white rounded-full">Certified Producer</p>
                  <p className="text-xl font-black text-nature-950">{crop.farmerName || 'Verified Farmer'}</p>
                  <div className="flex items-center mt-1 text-nature-500 font-bold text-xs space-x-3">
                     <div className="flex items-center"><Star size={14} className="mr-1 fill-nature-500" /> 4.9 Rating</div>
                     <div className="text-nature-200">/</div>
                     <div>52 Sales</div>
                  </div>
               </div>
               <ChevronRight className="text-nature-200 group-hover:text-nature-400 group-hover:translate-x-2 transition-premium" />
            </div>

            {/* Selection & Checkout */}
            <div className="bg-white rounded-[3.5rem] p-10 shadow-2xl shadow-nature-100 border border-nature-50 space-y-10 group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-24 h-24 bg-nature-500/5 rounded-full -mr-8 -mt-8"></div>
               
               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Configure Quantity</label>
                    <div className="flex items-center bg-nature-50 p-2 rounded-2xl w-fit border border-nature-100 transition-premium focus-within:bg-white focus-within:shadow-xl focus-within:shadow-nature-100">
                      <button 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-12 h-12 flex items-center justify-center text-nature-600 hover:bg-white rounded-xl transition-premium font-black text-2xl active:scale-95"
                      >
                        -
                      </button>
                      <input 
                        type="number" 
                        value={quantity} 
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-20 text-center bg-transparent font-black text-xl text-nature-950 focus:outline-none"
                      />
                      <button 
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-12 h-12 flex items-center justify-center text-nature-600 hover:bg-white rounded-xl transition-premium font-black text-2xl active:scale-95"
                      >
                        +
                      </button>
                      <span className="pr-6 pl-2 text-nature-400 font-bold text-sm tracking-widest uppercase">{crop.unit}</span>
                    </div>
                  </div>
                  
                  <div className="text-right space-y-1">
                     <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none">Net Payable</p>
                     <div className="flex items-center justify-end text-5xl font-black text-nature-600 tracking-tighter tabular-nums drop-shadow-sm">
                        <IndianRupee size={32} strokeWidth={3} className="mr-1" />
                        <span>{totalPrice.toLocaleString()}</span>
                     </div>
                  </div>
               </div>

               <div className="pt-8 border-t border-nature-50">
                  <Link to={`/checkout/${crop.id}?qty=${quantity}`}>
                    <Button variant="primary" size="lg" fullWidth className="py-6 rounded-[2rem] text-2xl font-black bg-nature-600 hover:bg-nature-700 shadow-3xl shadow-nature-600/30">
                       Proceed to Checkout <ChevronRight size={28} className="ml-2 group-hover:translate-x-2 transition-premium" />
                    </Button>
                  </Link>
                  
                  <div className="flex items-center justify-center space-x-6 mt-8">
                     <div className="flex items-center text-[10px] font-black text-nature-400 uppercase tracking-widest">
                        <ShieldCheck size={14} className="mr-2 text-nature-500" />
                        Escrow Secure
                     </div>
                     <div className="flex items-center text-[10px] font-black text-nature-400 uppercase tracking-widest">
                        <Truck size={14} className="mr-2 text-nature-500" />
                        Logistics Insured
                     </div>
                  </div>
               </div>
            </div>

            <div className="flex items-start space-x-5 p-8 bg-nature-50/50 rounded-[2.5rem] border border-nature-100">
               <Info size={24} className="text-nature-400 mt-1 flex-shrink-0" />
               <p className="text-sm font-bold text-nature-700/60 leading-relaxed">
                 Price is negotiable for bulk orders exceeding 100 quintals. Connect with our enterprise support team for institutional procurement and wholesale contracts. 
               </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
