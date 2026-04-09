import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, IndianRupee, Tag, ShieldCheck, ArrowRight, User } from 'lucide-react';
import Button from './Button';

const CropCard = ({ crop }) => {
  if (!crop) return null;

  return (
    <div className="group bg-white rounded-[2.5rem] border border-nature-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden flex flex-col h-full font-sans">
      {/* Image Area */}
      <div className="relative aspect-[4/3] overflow-hidden bg-nature-50">
        <img 
          src={crop.image || `https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=800&auto=format&fit=crop`} 
          alt={crop.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
          loading="lazy"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
           <div className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-nature-900 uppercase tracking-widest flex items-center shadow-lg border border-white/20">
              <Tag size={12} className="mr-2 text-nature-600" />
              {crop.unit === 'quintal' ? 'Bulk / Wholesale' : 'Retail / Harvest'}
           </div>
           {crop.deliveryType === 'Platform Delivery' && (
             <div className="bg-nature-600 px-4 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-widest flex items-center shadow-lg animate-fade-in">
                <ShieldCheck size={12} className="mr-2" />
                Verified Logistics
             </div>
           )}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-8 flex-1 flex flex-col space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between items-start">
             <h3 className="text-2xl font-black text-nature-950 tracking-tight leading-none group-hover:text-nature-600 transition-premium">
               {crop.name}
             </h3>
          </div>
          <div className="flex items-center text-nature-700/50 font-bold text-sm tracking-tight">
             <MapPin size={14} className="mr-1.5 text-nature-400" />
             {crop.location}
          </div>
        </div>

        <div className="flex items-center space-x-3 p-4 bg-nature-50/50 rounded-2xl border border-nature-100/50">
           <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-nature-600 border border-nature-100">
              <User size={18} />
           </div>
           <div className="flex-1">
              <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-0.5">Farmer Vendor</p>
              <p className="text-sm font-black text-nature-900">{crop.farmerName || 'Verified Producer'}</p>
           </div>
        </div>

        <div className="flex items-end justify-between pt-4 mt-auto">
          <div className="space-y-1">
             <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none">Price per {crop.unit}</p>
             <div className="flex items-center text-3xl font-black text-nature-950 tracking-tighter tabular-nums">
                <IndianRupee size={22} strokeWidth={3} className="text-nature-500 mr-0.5" />
                <span>{crop.price}</span>
             </div>
          </div>
          <div className="text-right">
             <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none mb-1">Available</p>
             <p className="text-lg font-black text-nature-900 tracking-tight">
               {crop.quantity} <span className="text-nature-400 text-sm">{crop.unit}</span>
             </p>
          </div>
        </div>

        <div className="pt-4">
          <Link to={`/product/${crop.id}`}>
            <Button variant="outline" fullWidth size="lg" className="rounded-2xl py-4 font-black text-xs uppercase tracking-widest border-2 border-nature-100 group-hover:border-nature-500 group-hover:text-nature-600 hover:bg-nature-50">
              View Specifics <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-premium" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CropCard;
