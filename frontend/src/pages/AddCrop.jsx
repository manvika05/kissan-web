import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { 
  Plus, Package, MapPin, IndianRupee, Camera, 
  Info, ShieldCheck, ArrowRight, Loader2, Leaf 
} from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';

const AddCrop = () => {
  const navigate = useNavigate();
  const { addCrop } = useMockData() || {};
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Grains',
    quantity: '',
    unit: 'quintal',
    price: '',
    location: '',
    deliveryType: 'Platform Delivery',
    description: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addCrop?.(formData);
      setLoading(false);
      setIsSuccess(true);
      setTimeout(() => navigate('/farmer/listings'), 1500);
    } catch (err) {
      setLoading(false);
      console.error('Add crop failed', err);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-white rounded-[4rem] border border-nature-100 shadow-2xl shadow-nature-100/50 animate-fade-in text-center space-y-8 max-w-2xl mx-auto">
        <div className="w-24 h-24 bg-nature-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-nature-500/20 animate-bounce-slow">
           <Plus size={56} strokeWidth={3} className="rotate-45" />
        </div>
        <div className="space-y-3">
           <h2 className="text-4xl font-black text-nature-950 tracking-tight">Harvest Listed!</h2>
           <p className="text-xl text-nature-700/60 font-medium">Your crop is now live on the nationwide marketplace.</p>
        </div>
        <div className="flex items-center space-x-3 text-sm font-black text-nature-500 uppercase tracking-widest bg-nature-50 px-6 py-3 rounded-2xl border border-nature-100">
           <Loader2 size={18} className="animate-spin" />
           <span>Redirecting to Inventory Hub...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-fade-in pb-20 font-sans max-w-5xl mx-auto">
      {/* Header Area */}
      <div className="text-center md:text-left space-y-4">
        <div className="inline-flex px-4 py-1.5 bg-nature-100 rounded-full text-[10px] font-black uppercase tracking-widest text-nature-700 border border-nature-200">
           Digital Marketplace Registry
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-nature-950 tracking-tighter leading-none">
          List Your <span className="text-nature-600">Harvest</span>
        </h1>
        <p className="text-xl text-nature-700/60 font-medium tracking-tight">Upload your crop details to reach verified buyers across India instantly.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Details Section */}
        <div className="lg:col-span-2 space-y-10">
           <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-nature-50 space-y-10 transition-premium hover:shadow-2xl">
              <div className="flex items-center space-x-4 mb-2">
                 <div className="w-12 h-12 bg-nature-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
                    <Leaf size={24} />
                 </div>
                 <h3 className="text-2xl font-black text-nature-950 tracking-tight leading-none uppercase tracking-widest text-[10px]">Crop Identity</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Crop Name / Variety</label>
                    <Input 
                      placeholder="e.g. Premium Basmati Rice" 
                      required 
                      className="py-4 rounded-2xl bg-nature-50 border-transparent text-lg font-black"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Market Category</label>
                    <select 
                      className="w-full bg-nature-50 border border-transparent rounded-2xl px-6 py-4 text-lg font-black text-nature-950 appearance-none focus:outline-none focus:ring-4 focus:ring-nature-500/10"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      <option>Grains</option>
                      <option>Vegetables</option>
                      <option>Fruits</option>
                      <option>Spices</option>
                    </select>
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Detailed Description (Optional)</label>
                 <textarea 
                   placeholder="Fresh harvest from Punjab, organic certified, high grain quality..."
                   className="w-full bg-nature-50 border border-transparent rounded-2xl p-6 text-lg font-black text-nature-950 focus:outline-none focus:ring-4 focus:ring-nature-500/10 min-h-[160px]"
                   value={formData.description}
                   onChange={(e) => setFormData({...formData, description: e.target.value})}
                 ></textarea>
              </div>
           </div>

           {/* Inventory & Pricing Grid */}
           <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-nature-50 space-y-10 group hover:shadow-2xl transition-premium">
              <div className="flex items-center space-x-4 mb-2">
                 <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
                    <IndianRupee size={24} />
                 </div>
                 <h3 className="text-2xl font-black text-nature-950 tracking-tight leading-none uppercase tracking-widest text-[10px]">Inventory Hub</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Total Stock Volume</label>
                    <div className="flex items-center space-x-3">
                       <Input 
                         type="number" 
                         placeholder="0.00" 
                         required 
                         className="py-4 rounded-2xl bg-nature-50 border-transparent text-lg font-black"
                         value={formData.quantity}
                         onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                       />
                       <select 
                         className="w-32 bg-nature-950 text-white border-transparent rounded-2xl px-4 py-4 text-sm font-black appearance-none focus:outline-none focus:ring-4 focus:ring-nature-500/30"
                         value={formData.unit}
                         onChange={(e) => setFormData({...formData, unit: e.target.value})}
                       >
                         <option>quintal</option>
                         <option>kg</option>
                         <option>ton</option>
                       </select>
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Price per {formData.unit} (₹)</label>
                    <div className="relative group">
                       <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-nature-400 pointer-events-none z-20" size={18} />
                       <Input 
                         type="number" 
                         placeholder="0" 
                         required 
                         className="pl-12 py-4 rounded-2xl bg-nature-50 border-transparent text-lg font-black group-focus-within:bg-white border-2 border-transparent focus:border-nature-500 group-hover:bg-nature-100"
                         value={formData.price}
                         onChange={(e) => setFormData({...formData, price: e.target.value})}
                       />
                    </div>
                 </div>
              </div>

              <div className="pt-6 border-t border-nature-50 md:flex md:items-center md:justify-between space-y-4 md:space-y-0">
                 <div className="flex items-center space-x-3 text-nature-400 font-bold text-sm">
                    <ShieldCheck size={18} className="text-nature-500" />
                    <span>Real-time market price insight enabled.</span>
                 </div>
                 <p className="text-xl font-black text-nature-950">Estimated Value: <span className="text-nature-600">₹{(formData.quantity * formData.price).toLocaleString()}</span></p>
              </div>
           </div>
        </div>

        {/* Side Actions Column */}
        <div className="space-y-10">
           {/* Visual Identification Area */}
           <div className="bg-substrate-100 rounded-[3rem] p-10 text-nature-900 relative overflow-hidden shadow-2xl shadow-nature-200/40 border border-nature-200 group min-h-[300px] flex flex-col items-center justify-center text-center">
              <div className="absolute top-0 right-0 w-32 h-32 bg-nature-300/30 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
              <div className="relative z-10 space-y-6">
                 <div className="w-20 h-20 bg-white rounded-3xl mx-auto flex items-center justify-center border border-nature-100 text-nature-700 group-hover:rotate-6 transition-premium">
                    <Camera size={32} strokeWidth={2} />
                 </div>
                 <h4 className="text-2xl font-black leading-tight tracking-tight text-nature-950">Crop Media</h4>
                 <p className="text-nature-800 text-sm leading-relaxed font-medium">Add high-quality harvest photos to increase visibility by 2.4x.</p>
                 <button className="bg-nature-500 text-white font-black px-8 py-3 rounded-2xl text-sm hover:bg-nature-400 transition-premium shadow-xl shadow-nature-500/10 flex items-center mx-auto space-x-2">
                    <span>Choose File</span>
                 </button>
              </div>
           </div>

           {/* Location & Delivery Section */}
           <div className="bg-white rounded-[3.5rem] p-10 shadow-sm border border-nature-50 space-y-10">
              <div className="flex items-center space-x-4 mb-2">
                 <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
                    <MapPin size={24} />
                 </div>
                 <h3 className="text-2xl font-black text-nature-950 tracking-tight leading-none uppercase tracking-widest text-[10px]">Supply Logistics</h3>
              </div>

              <div className="space-y-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Harvest Origin (City/PIN)</label>
                    <Input 
                      placeholder="e.g. Ludhiana, Punjab" 
                      required 
                      className="py-4 rounded-2xl bg-nature-50 border-transparent text-black font-black"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                 </div>

                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Fulfillment Mode</label>
                    {[
                      { id: 'Platform Delivery', title: 'Portal Logistics', sub: 'Nationwide tracking', icon: <Package size={16} /> },
                      { id: 'Self Delivery', title: 'Self Shipment', sub: 'Traditional arrangement', icon: <Camera size={16} /> }
                    ].map((mode) => (
                      <label 
                        key={mode.id}
                        className={`
                          p-6 rounded-[2rem] border-2 cursor-pointer transition-premium flex items-start space-x-4
                          ${formData.deliveryType === mode.id 
                            ? 'bg-nature-50 border-nature-500 shadow-md translate-y-[-2px]' 
                            : 'bg-white border-nature-50 hover:bg-nature-50/30'}
                        `}
                      >
                         <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 transition-colors ${formData.deliveryType === mode.id ? 'bg-nature-500 border-nature-500' : 'bg-white border-nature-200'}`}>
                            {formData.deliveryType === mode.id && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                         </div>
                         <input 
                           type="radio" 
                           className="hidden" 
                           checked={formData.deliveryType === mode.id}
                           onChange={() => setFormData({...formData, deliveryType: mode.id})}
                         />
                         <div className="flex-1">
                            <p className="font-black text-nature-950 tracking-tight text-base leading-none">{mode.title}</p>
                            <p className="text-[10px] text-nature-400 font-bold mt-1 uppercase tracking-widest">{mode.sub}</p>
                         </div>
                      </label>
                    ))}
                 </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-nature-50/50 rounded-2xl text-nature-600 border border-nature-50">
                 <Info size={16} />
                 <p className="text-[10px] font-bold leading-tight">Delivery costs are calculated dynamically based on distance and vehicle type.</p>
              </div>
           </div>

           {/* Final Submission */}
           <div className="pt-8">
             <Button 
                type="submit" 
                variant="primary" 
                size="lg" 
                fullWidth 
                disabled={loading}
                className="py-6 rounded-[2rem] text-xl font-black bg-nature-600 hover:bg-nature-700 shadow-3xl shadow-nature-600/20"
              >
                {loading ? (
                  <div className="flex items-center space-x-3">
                    <Loader2 size={24} className="animate-spin" />
                    <span>Analyzing Harvest...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-3">
                    <span>List Crop Live</span>
                    <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                )}
             </Button>
             <p className="text-center text-[10px] font-black text-nature-400 uppercase tracking-widest mt-6">By listing, you agree to Market Terms.</p>
           </div>
        </div>
      </form>
    </div>
  );
};

export default AddCrop;
