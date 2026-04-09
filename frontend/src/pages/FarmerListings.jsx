import React from 'react';
import { useMockData } from '../context/MockDataContext';
import { Package, MapPin, IndianRupee, Edit3, Trash2, ExternalLink, ChevronRight, Filter } from 'lucide-react';
import Button from '../components/Button';

const FarmerListings = () => {
  const { crops = [], user } = useMockData() || {};

  const myCrops = crops.filter((c) => user?.id && String(c?.farmerId) === String(user.id));

  return (
    <div className="space-y-12 animate-fade-in pb-12 font-sans">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 overflow-hidden">
        <div className="space-y-2">
           <div className="inline-flex px-4 py-1.5 bg-nature-100 rounded-full text-[10px] font-black uppercase tracking-widest text-nature-700 border border-nature-200">
             Inventory Management
           </div>
           <h1 className="text-4xl md:text-5xl font-black text-nature-950 tracking-tighter leading-none">
             My <span className="text-nature-600">Listings</span>
           </h1>
           <p className="text-lg text-nature-700/60 font-medium tracking-tight">Real-time status of your agricultural inventory and sales.</p>
        </div>
        <div className="flex items-center space-x-4">
           <button className="p-4 bg-white text-nature-900 rounded-[1.5rem] border border-nature-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-premium flex items-center space-x-2 font-black text-xs uppercase tracking-widest">
              <Filter size={18} />
              <span>Sort By</span>
           </button>
           <Button variant="primary" size="lg" className="rounded-[1.5rem] px-8 py-4 font-black shadow-xl shadow-nature-500/20">
              Add New Harvest
           </Button>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-white rounded-[3rem] shadow-2xl shadow-nature-100 border border-nature-50 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-nature-50/50">
            <tr className="border-b border-nature-100/50">
              <th className="px-10 py-8 text-[10px] font-black text-nature-400 uppercase tracking-widest">Crop Identity</th>
              <th className="px-10 py-8 text-[10px] font-black text-nature-400 uppercase tracking-widest">Location / Origin</th>
              <th className="px-10 py-8 text-[10px] font-black text-nature-400 uppercase tracking-widest">Inventory Status</th>
              <th className="px-10 py-8 text-[10px] font-black text-nature-400 uppercase tracking-widest">Unit Price</th>
              <th className="px-10 py-8 text-[10px] font-black text-nature-400 uppercase tracking-widest text-right">Operations</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-nature-100/50">
            {myCrops.map((crop) => (
              <tr key={crop.id} className="hover:bg-nature-50/30 transition-premium group">
                <td className="px-10 py-8">
                  <div className="flex items-center space-x-5">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-nature-100 flex items-center justify-center text-nature-600 shadow-inner group-hover:scale-110 transition-premium">
                      <Package size={28} />
                    </div>
                    <div>
                      <p className="text-xl font-black text-nature-950 group-hover:text-nature-600 transition-premium tracking-tight">{crop.name}</p>
                      <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mt-0.5">#{crop.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="flex items-center text-nature-700 font-bold whitespace-nowrap">
                    <MapPin size={16} className="mr-2 text-nature-300" />
                    {crop.location}
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="flex flex-col space-y-1">
                     <p className="text-lg font-black text-nature-950 tracking-tight">{crop.quantity} {crop.unit}</p>
                     <div className="flex items-center text-[10px] font-black text-nature-600 uppercase tracking-widest bg-nature-50 px-2.5 py-1 rounded-full border border-nature-100 w-fit">
                        Available Now
                     </div>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="flex items-center text-xl font-black text-nature-950 tracking-tighter">
                    <IndianRupee size={16} strokeWidth={3} className="mr-0.5 text-nature-400" />
                    <span>{crop.price}</span>
                  </div>
                </td>
                <td className="px-10 py-8">
                  <div className="flex items-center justify-end space-x-3 opacity-0 group-hover:opacity-100 transition-premium translate-x-2 group-hover:translate-x-0">
                    <button className="p-3 bg-white text-nature-600 rounded-2xl hover:bg-nature-600 hover:text-white shadow-xl shadow-nature-100 transition-premium border border-nature-50">
                      <Edit3 size={18} />
                    </button>
                    <button className="p-3 bg-white text-red-500 rounded-2xl hover:bg-red-500 hover:text-white shadow-xl shadow-nature-100 transition-premium border border-nature-50">
                      <Trash2 size={18} />
                    </button>
                    <button className="p-3 bg-white text-nature-800 rounded-2xl hover:bg-nature-700 hover:text-white shadow-xl shadow-nature-100 transition-premium border border-nature-100">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-8">
        {myCrops.map((crop) => (
          <div key={crop.id} className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-nature-100 border border-nature-50 space-y-8 animate-slide-up group overflow-hidden relative">
             <div className="absolute top-0 right-0 w-24 h-24 bg-nature-500/5 rounded-full -mr-8 -mt-8"></div>
             
             <div className="flex items-center justify-between">
                <div className="flex items-center space-x-5">
                   <div className="w-14 h-14 rounded-2xl bg-nature-600 text-white flex items-center justify-center shadow-lg">
                      <Package size={24} />
                   </div>
                   <div>
                      <h3 className="text-2xl font-black text-nature-950 tracking-tight leading-none group-hover:text-nature-600 transition-premium">{crop.name}</h3>
                      <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest mt-1">Ref: #{crop.id}</p>
                   </div>
                </div>
                <button className="p-3 bg-nature-50 text-nature-600 rounded-2xl"><Edit3 size={18} /></button>
             </div>

             <div className="grid grid-cols-2 gap-8 items-end border-y border-nature-50 py-8">
                <div className="space-y-4">
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none">Stock Vol.</p>
                      <p className="text-lg font-black text-nature-950 tracking-tight">{crop.quantity} {crop.unit}</p>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none">Location</p>
                      <div className="flex items-center text-sm font-bold text-nature-800">
                         <MapPin size={12} className="mr-1 text-nature-300" />
                         {crop.location}
                      </div>
                   </div>
                </div>
                <div className="space-y-1 text-right">
                   <p className="text-[10px] font-black text-nature-400 uppercase tracking-widest leading-none">Market Price</p>
                   <div className="flex items-center justify-end text-3xl font-black text-nature-950 tracking-tighter tabular-nums">
                      <IndianRupee size={20} strokeWidth={3} className="text-nature-500 mr-0.5" />
                      <span>{crop.price}</span>
                   </div>
                </div>
             </div>

             <div className="flex justify-between items-center bg-nature-50 -mx-10 -mb-10 px-10 py-6">
                <div className="flex items-center text-nature-600 font-bold space-x-2">
                   <div className="w-2 h-2 rounded-full bg-nature-600"></div>
                   <span className="text-[10px] font-black uppercase tracking-[0.2em]">Listing Active</span>
                </div>
                <button className="flex items-center space-x-2 text-nature-950 font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-premium">
                   <span>Details</span>
                   <ChevronRight size={18} />
                </button>
             </div>
          </div>
        ))}
      </div>

      {myCrops.length === 0 && (
        <div className="py-32 text-center space-y-8 bg-white rounded-[4rem] border border-dashed border-nature-200 animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-nature-500/5 pointer-events-none"></div>
          <div className="w-24 h-24 bg-nature-100 rounded-full flex items-center justify-center mx-auto text-nature-400 shadow-inner">
             <Package size={42} />
          </div>
          <div className="space-y-4 max-w-sm mx-auto px-6 relative z-10">
             <h3 className="text-3xl font-black text-nature-950 tracking-tight leading-none">Inventory Empty</h3>
             <p className="text-lg text-nature-700/60 font-medium leading-relaxed">
               You haven't listed any crops for sale yet. Start by adding your first harvest.
             </p>
             <Button variant="primary" size="lg" className="rounded-2xl px-12 py-5 font-black text-xl shadow-xl shadow-nature-500/20">
               Create First Listing
             </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerListings;
