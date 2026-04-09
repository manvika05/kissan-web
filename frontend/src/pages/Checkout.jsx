import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { 
  ArrowLeft, ShoppingBag, Truck, MapPin, IndianRupee, 
  CheckCircle, ShieldCheck, AlertCircle, Calendar, CreditCard, User,
  ChevronRight, Info, Package, Loader2
} from 'lucide-react';
import Button from '../components/Button';

const Checkout = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { crops = [], placeOrder, calculateDelivery } = useMockData() || {};
  
  const queryParams = new URLSearchParams(location.search);
  const initialQty = parseInt(queryParams.get('qty')) || 1;
  const [quantity, setQuantity] = useState(initialQty);
  const [deliveryMethod, setDeliveryMethod] = useState('Platform Delivery');
  const [deliveryCost, setDeliveryCost] = useState(0);
  const [step, setStep] = useState(1); // 1: Details, 2: Payment (Simulated), 3: Success
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const crop = crops.find((c) => String(c.id) === String(id));

  useEffect(() => {
    const updateDeliveryCost = async () => {
      if (!crop) return;
      try {
        const payload = { distance: 120, quantity, unit: crop.unit };
        const result = await calculateDelivery?.(payload.distance, payload.quantity, payload.unit);
        setDeliveryCost(Number(result ?? 0));
      } catch (err) {
        console.warn('Delivery API failed', err);
        setDeliveryCost(0);
      }
    };
    updateDeliveryCost();
  }, [crop, quantity, deliveryMethod, calculateDelivery]);

  if (!crop) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-8 animate-fade-in text-center px-6">
        <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center shadow-inner">
           <AlertCircle size={48} />
        </div>
        <div className="space-y-4 max-w-sm">
           <h2 className="text-4xl font-black text-nature-950 tracking-tighter">Selection Missing</h2>
           <p className="text-lg text-nature-700/60 font-medium leading-relaxed">The item you were trying to purchase is no longer available in your session.</p>
        </div>
        <Button variant="primary" size="lg" onClick={() => navigate('/marketplace')} className="rounded-2xl px-12 py-5 font-black text-xl shadow-2xl shadow-nature-500/20">
           Marketplace Hub
        </Button>
      </div>
    );
  }

  const subtotal = crop.price * quantity;
  const platformFee = Math.round(subtotal * 0.02);
  const total = subtotal + (deliveryMethod === 'Platform Delivery' ? deliveryCost : 0) + platformFee;

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError('');

    try {
      await placeOrder?.({
        cropId: crop.id,
        cropName: crop.name,
        quantity,
        unit: crop.unit,
        totalPrice: total,
        deliveryMethod,
        farmerId: crop.farmerId,
        farmerName: crop.farmerName
      });
      setStep(3);
    } catch (err) {
      setError(err?.message || 'Order placement failed');
    } finally {
      setLoading(false);
    }
  };

  if (step === 3) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center p-6 bg-nature-50/30 font-sans animate-fade-in selection:bg-nature-500 selection:text-white">
        <div className="max-w-xl w-full bg-white rounded-[3.5rem] p-12 lg:p-16 text-center shadow-3xl shadow-nature-200/40 border border-nature-100 flex flex-col items-center space-y-10 group relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-nature-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
           <div className="w-24 h-24 bg-nature-600 text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-nature-500/30 animate-bounce-slow">
              <CheckCircle size={56} strokeWidth={3} />
           </div>
           <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-black text-nature-950 tracking-tighter leading-none">Order Secured!</h1>
              <p className="text-lg text-nature-700/60 font-medium">Your request #ORD-TX{Math.floor(Math.random() * 900000 + 100000)} has been processed successfully.</p>
           </div>
           
           <div className="w-full bg-nature-50 rounded-[2.5rem] p-10 border border-nature-100 space-y-6 text-left relative z-10 group-hover:bg-white group-hover:shadow-2xl transition-premium">
              <div className="flex justify-between items-center pb-6 border-b border-nature-100/50">
                 <p className="text-[10px] font-black text-nature-500 uppercase tracking-[0.2em] leading-none mb-0.5">Tracking Workflow</p>
                 <ShieldCheck size={18} className="text-nature-600" />
              </div>
              <ul className="space-y-5">
                 {[
                   "Farmer acknowledgment within 24 hours.",
                   `Automated Escrow lock for ₹${total.toLocaleString()}.`,
                   "Logistics dispatch tracking enabled."
                 ].map((text, i) => (
                   <li key={i} className="flex items-start space-x-4 text-nature-950 font-black">
                     <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-[10px] border border-nature-100 shadow-sm flex-shrink-0 mt-0.5">{i+1}</div>
                     <span className="text-sm leading-tight">{text}</span>
                   </li>
                 ))}
              </ul>
           </div>

           <div className="flex flex-col sm:flex-row gap-6 w-full pt-6">
              <Button variant="primary" fullWidth size="lg" onClick={() => navigate('/marketplace')} className="rounded-2xl py-5 bg-nature-950 hover:bg-black font-black text-lg shadow-2xl">
                 Live Marketplace
              </Button>
              <Button variant="outline" fullWidth size="lg" className="rounded-2xl py-5 font-black text-lg border-2 border-nature-100 hover:bg-nature-50 transition-premium">
                 View History
              </Button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-nature-50/30 min-h-screen pt-32 pb-24 font-sans animate-fade-in selection:bg-nature-500 selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs & Steps */}
        <div className="mb-12 space-y-12">
           <button onClick={() => navigate(-1)} className="flex items-center space-x-3 text-nature-600 hover:text-nature-950 transition-premium group">
             <div className="p-3 bg-white rounded-2xl shadow-sm border border-nature-100 group-hover:-translate-x-1 transition-premium">
                <ArrowLeft size={18} />
             </div>
             <span className="font-black text-[10px] uppercase tracking-widest">Back to Harvest Details</span>
           </button>

           <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="space-y-2">
                 <h1 className="text-4xl md:text-6xl font-black text-nature-950 tracking-tighter leading-none uppercase tracking-widest text-[10px]">Portal <span className="text-nature-600">Checkout</span></h1>
                 <p className="text-xl text-nature-700/60 font-medium">Configure your acquisition nodes and logistics flow.</p>
              </div>
              
              <div className="flex items-center space-x-6 p-4 bg-white/50 backdrop-blur-md rounded-[2rem] border border-nature-100 shadow-sm overflow-x-auto selection:bg-nature-100">
                 {[
                   { label: 'Harvest Details', active: step >= 1 },
                   { label: 'Escrow Payment', active: step >= 2 },
                   { label: 'Network Pulse', active: step >= 3 },
                 ].map((s, i) => (
                   <div key={i} className="flex items-center space-x-4 flex-shrink-0 first:ml-2 last:mr-2">
                      <div className="flex items-center space-x-4">
                         <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs ${s.active ? 'bg-nature-950 text-white shadow-xl rotate-6' : 'bg-nature-50 text-nature-200 border border-nature-100'}`}>
                            {i + 1}
                         </div>
                         <span className={`text-[10px] font-black uppercase tracking-widest ${s.active ? 'text-nature-950' : 'text-nature-200'}`}>{s.label}</span>
                      </div>
                      {i < 2 && <div className="w-8 h-px bg-nature-100 hidden sm:block"></div>}
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 xl:gap-24 items-start">
          
          {/* Main Form Area */}
          <div className="flex-1 space-y-12">
            
            {/* Delivery Meta */}
            <div className="bg-white rounded-[3.5rem] p-10 shadow-sm border border-nature-50 space-y-10 group hover:shadow-2xl transition-premium relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-nature-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
               
               <div className="flex items-center space-x-5 mb-2">
                  <div className="w-14 h-14 bg-nature-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg group-hover:rotate-6 transition-premium">
                    <Truck size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-nature-950 tracking-tight leading-none uppercase tracking-widest text-[10px]">Supply Chains</h3>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    { id: 'Self Delivery', title: 'Self Acquisition', sub: 'Manual transport arrangements', icon: <User size={18} /> },
                    { id: 'Platform Delivery', title: 'Portal Full Logistics', sub: 'Climate-controlled nationwide', icon: <Package size={18} /> }
                  ].map((method) => (
                    <label 
                      key={method.id}
                      className={`
                        p-8 rounded-[2.5rem] border-2 cursor-pointer transition-premium flex items-start space-x-6 relative group/card
                        ${deliveryMethod === method.id 
                          ? 'bg-nature-50 border-nature-500 shadow-xl shadow-nature-500/10 translate-y-[-4px]' 
                          : 'bg-white border-nature-50 hover:bg-nature-50/50 hover:border-nature-200'}
                      `}
                    >
                       <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-1 transition-colors ${deliveryMethod === method.id ? 'bg-nature-500 border-nature-500 shadow-md' : 'bg-white border-nature-100'}`}>
                          {deliveryMethod === method.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                       </div>
                       <input 
                         type="radio" 
                         className="hidden" 
                         checked={deliveryMethod === method.id}
                         onChange={() => setDeliveryMethod(method.id)}
                       />
                       <div className="flex-1 space-y-1">
                          <p className="font-black text-nature-950 tracking-tighter text-xl leading-none">{method.title}</p>
                          <p className="text-[10px] text-nature-400 font-bold uppercase tracking-widest mt-2">{method.sub}</p>
                       </div>
                       <div className="text-nature-100 group-hover/card:text-nature-200 transition-colors">{method.icon}</div>
                    </label>
                  ))}
               </div>

               <div className="pt-10 border-t border-nature-50 flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="flex items-center space-x-5 px-8 py-5 bg-nature-50 rounded-[2rem] border border-nature-100 group-hover:bg-white transition-premium cursor-pointer shadow-sm active:scale-95">
                     <div className="w-12 h-12 bg-white shadow-xl rounded-2xl flex items-center justify-center text-nature-600 border border-nature-50">
                        <MapPin size={24} />
                     </div>
                     <div>
                        <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-1 shadow-sm w-fit px-2 py-0.5 bg-white rounded-full">Delivery Destination</p>
                        <p className="text-base font-black text-nature-950 tracking-tight">Tech Hub, Bangalore, KAR (560001)</p>
                     </div>
                  </div>
                  <Button variant="ghost" className="text-nature-600 font-black text-xs uppercase tracking-widest hover:translate-x-2 transition-premium px-4 py-2">
                    Modify Node <ChevronRight size={14} className="ml-1" />
                  </Button>
               </div>
            </div>

            {/* Payment Pulse Mock */}
            <div className="bg-white rounded-[4rem] p-12 shadow-sm border border-nature-50 space-y-10 group hover:shadow-2xl transition-premium">
               <div className="flex items-center justify-between">
                 <div className="flex items-center space-x-5">
                    <div className="w-14 h-14 bg-nature-950 text-white rounded-[1.5rem] flex items-center justify-center shadow-lg group-hover:rotate-12 transition-premium">
                      <CreditCard size={24} />
                    </div>
                    <h3 className="text-2xl font-black text-nature-950 tracking-tight leading-none uppercase tracking-widest text-[10px]">Payment Protocol</h3>
                 </div>
                 <div className="bg-nature-50 px-6 py-2 rounded-2xl text-[10px] font-black text-nature-600 uppercase tracking-widest border border-nature-100">
                    Escrow Verified
                 </div>
               </div>
               
               <div className="flex items-center justify-between p-8 bg-nature-50/50 rounded-[2.5rem] border border-nature-100 group-hover:bg-white transition-premium shadow-inner group-hover:shadow-2xl">
                  <div className="flex items-center space-x-6 font-bold text-nature-950">
                     <div className="w-16 h-12 bg-nature-950 rounded-2xl flex items-center justify-center p-3 shadow-xl">
                        <div className="w-full h-full bg-nature-200/20 rounded-md"></div>
                     </div>
                     <div>
                        <p className="text-lg font-black tracking-tight leading-none">Internal Network Wallet</p>
                        <p className="text-[10px] font-bold text-nature-400 mt-1 uppercase tracking-widest">Available Balance: ₹5,40,200</p>
                     </div>
                  </div>
                  <div className="flex items-center space-x-2 text-nature-500 font-black text-xs uppercase tracking-widest bg-white p-2 px-4 rounded-xl shadow-lg shadow-nature-100 border border-nature-50">
                     <ShieldCheck size={16} />
                     <span>Active</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Sticky Net Balance Summary */}
          <div className="lg:w-[450px] w-full">
            <div className="bg-white rounded-[4rem] shadow-[0_48px_100px_-20px_rgba(20,93,43,0.15)] p-12 border border-nature-100 sticky top-32 space-y-10 group overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-nature-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
               
               <div>
                  <h3 className="text-3xl font-black text-nature-950 tracking-tighter leading-none mb-2">Net Valuation</h3>
                  <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest px-1">Order #ORD-{id.substring(0, 4)}</p>
               </div>
               
               <div className="flex items-center space-x-6 p-8 bg-nature-50/50 rounded-[2.5rem] border border-nature-100 group-hover:bg-white transition-premium group-hover:shadow-xl">
                  <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-nature-600 shadow-2xl shadow-nature-100 border border-nature-50 group-hover:scale-110 transition-premium">
                     <ShoppingBag size={28} />
                  </div>
                  <div className="flex-1 space-y-1">
                     <p className="font-black text-nature-950 tracking-tight text-xl leading-none">{crop.name}</p>
                     <p className="text-xs font-black text-nature-400 uppercase tracking-widest">{quantity} {crop.unit} &times; ₹{crop.price}</p>
                  </div>
               </div>

               <div className="space-y-6 pt-6 border-t border-nature-50">
                  <div className="flex justify-between items-center text-sm font-black text-nature-800">
                     <span className="text-nature-400 tracking-widest uppercase text-[10px]">Harvest Subtotal</span>
                     <span className="text-lg">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-black ">
                     <span className="text-nature-400 tracking-widest uppercase text-[10px]">Supply Surcharge</span>
                     <span className={deliveryCost === 0 ? 'text-nature-600' : 'text-nature-800'}>
                       {deliveryCost === 0 ? '0 (SELF)' : `₹${deliveryCost.toLocaleString()}`}
                     </span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-black text-nature-800">
                     <span className="text-nature-400 tracking-widest uppercase text-[10px]">Network Fee (2%)</span>
                     <span className="text-lg">₹{platformFee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pt-8 border-t border-nature-100">
                     <span className="text-2xl font-black text-nature-950 tracking-tighter uppercase mb-1">Net Balance</span>
                     <div className="flex items-center text-5xl font-black text-nature-600 tracking-tighter underline decoration-nature-200 underline-offset-8 drop-shadow-sm tabular-nums">
                        <IndianRupee size={32} strokeWidth={3} className="text-nature-400 mr-2" />
                        <span>{total.toLocaleString()}</span>
                     </div>
                  </div>
               </div>

               <div className="pt-6 relative z-10">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    fullWidth 
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="py-6 text-2xl font-black rounded-[2rem] shadow-3xl shadow-nature-600/40 bg-nature-600 hover:bg-nature-700 active:scale-95 transition-premium group/btn"
                  >
                    {loading ? (
                      <div className="flex items-center space-x-3">
                        <Loader2 className="animate-spin" size={24} />
                        <span>Committing Node...</span>
                      </div>
                    ) : (
                      <span className="flex items-center justify-center">
                        Confirm Purchase <ShieldCheck size={28} className="ml-3 group-hover/btn:rotate-12 transition-transform" />
                      </span>
                    )}
                  </Button>
                  
                  {error && <p className="mt-4 text-center text-sm font-bold text-red-600">{error}</p>}
                  <div className="flex items-center justify-center space-x-3 mt-8 text-[10px] font-black text-nature-300 uppercase tracking-widest">
                     <Info size={14} className="text-nature-200" />
                     <span>Atomic Network Protection Enabled</span>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
