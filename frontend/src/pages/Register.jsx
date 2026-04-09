import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, User, ArrowRight, Leaf, Info, Loader2, MapPin, Building, Phone, Mail, Lock } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { useMockData } from '../context/MockDataContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useMockData() || {};
  const [role, setRole] = useState('buyer');
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const location = String(formData.get('location') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const password = String(formData.get('password') || '').trim();

    try {
      await register?.(role, { name, email, password, phone, location });
      navigate('/login');
    } catch (err) {
      setError(err?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 flex items-center justify-center p-6 bg-nature-50/50 font-sans animate-fade-in selection:bg-nature-500 selection:text-white">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-5 bg-white rounded-[4rem] shadow-[0_64px_120px_-30px_rgba(20,93,43,0.1)] overflow-hidden border border-nature-100 group">
        
        {/* Visual Brand Column (Left) */}
        <div className="hidden lg:block lg:col-span-2 relative overflow-hidden bg-substrate-100 p-20 text-nature-900 flex flex-col justify-between border-r border-nature-100">
           <div className="absolute top-0 right-0 w-1/2 h-full bg-nature-100/70 -skew-x-12 transform translate-x-32 pointer-events-none"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-nature-300/20 rounded-full blur-[100px] pointer-events-none"></div>
           
           <div className="relative z-10 space-y-12 animate-slide-up">
              <Link to="/" className="flex items-center space-x-3 group/logo">
                 <div className="bg-nature-600 rounded-2xl p-2.5 flex items-center justify-center shadow-2xl group-hover/logo:scale-110 transition-premium">
                    <Leaf className="text-white h-8 w-8" />
                 </div>
                 <span className="font-black text-3xl tracking-tighter">
                   Kissan<span className="text-nature-600 group-hover/logo:text-nature-700 transition-premium">Portal</span>
                 </span>
              </Link>
              
              <div className="space-y-8">
                 <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight">
                    Register <br /> New <span className="text-nature-700">Identity</span>
                 </h2>
                 <div className="space-y-6">
                    {[
                      { icon: <ShieldCheck size={20} className="text-nature-500" />, text: "Blockchain Verified Traceability" },
                      { icon: <Building size={20} className="text-nature-500" />, text: "Direct Farmer-to-Enterprise Link" },
                      { icon: <Globe size={20} className="text-nature-500" />, text: "Nationwide Supply Network" },
                    ].map((item, i) => (
                       <div key={i} className="flex items-center space-x-4 animate-slide-up" style={{ animationDelay: `${(i+1)*200}ms` }}>
                          <div className="p-3 bg-white/80 rounded-xl border border-nature-100 backdrop-blur-md">{item.icon}</div>
                          <span className="text-base font-black text-nature-900 tracking-tight">{item.text}</span>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           <div className="relative z-10 p-8 bg-white/80 rounded-[2.5rem] border border-nature-100 backdrop-blur-md group hover:bg-white transition-premium cursor-help">
              <div className="flex items-center space-x-4 mb-4">
                 <div className="w-10 h-10 rounded-xl bg-nature-600 text-white flex items-center justify-center shadow-xl">
                    <Info size={20} />
                 </div>
                 <p className="text-[10px] font-black uppercase tracking-widest text-nature-700">Node Compliance</p>
              </div>
              <p className="text-xs font-bold text-nature-900 leading-relaxed">
                 All new entries require secondary validation. Registering your identity hub initiates the node onboarding sequence.
              </p>
           </div>
        </div>

        {/* Register Interaction Column (Right) */}
        <div className="lg:col-span-3 p-10 md:p-20 lg:p-24 flex flex-col justify-center space-y-12 bg-white">
           <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-black text-nature-950 tracking-tighter leading-none uppercase tracking-widest text-[10px]">Create <span className="text-nature-600">Harvest Hub</span></h1>
              <p className="text-lg text-nature-700/60 font-medium">Define your operational parameters to continue.</p>
              {error && <p className="text-sm text-red-600 font-bold">{error}</p>}
           </div>

           <form onSubmit={handleRegister} className="space-y-10">
              {/* Role Pulse Selection */}
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-nature-700 uppercase tracking-widest ml-1">Service Protocol</label>
                 <div className="grid grid-cols-2 gap-6">
                    {[
                      { id: 'farmer', title: 'Producer Hub', sub: 'List Harvests', icon: <Leaf size={16} /> },
                      { id: 'buyer', title: 'Consumer/Buyer', sub: 'Procure Stock', icon: <ShoppingCart size={16} /> }
                    ].map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setRole(r.id)}
                        className={`
                          p-6 md:p-8 rounded-[2.5rem] border-2 transition-premium text-left relative group/role overflow-hidden
                          ${role === r.id 
                            ? 'bg-nature-700 text-white border-nature-800 shadow-3xl shadow-nature-700/30 scale-[1.02]' 
                            : 'bg-nature-50 text-nature-950 border-transparent hover:bg-nature-100'}
                        `}
                      >
                        <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl transition-all duration-1000 ${role === r.id ? 'bg-nature-500/20 scale-150' : 'bg-nature-400/5'}`}></div>
                        <div className="flex items-center justify-between mb-4 relative z-10">
                           <div className={`p-4 rounded-2xl shadow-xl transition-premium ${role === r.id ? 'bg-nature-600 text-white' : 'bg-white text-nature-600'}`}>{r.icon}</div>
                           <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${role === r.id ? 'bg-nature-500 border-nature-500' : 'bg-nature-100 border-nature-200'}`}>
                              {role === r.id && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                           </div>
                        </div>
                        <div className="relative z-10">
                           <p className={`text-xl font-black tracking-tighter leading-none ${role === r.id ? 'text-white' : 'text-nature-950'}`}>{r.title}</p>
                           <p className={`text-[10px] font-black uppercase tracking-widest mt-1.5 ${role === r.id ? 'text-white/90' : 'text-nature-700'}`}>{r.sub}</p>
                        </div>
                      </button>
                    ))}
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1 flex items-center">
                       <User size={12} className="mr-2" /> Full Name
                    </label>
                    <Input 
                      name="name"
                      placeholder="e.g. Ramesh Kumar" 
                      required 
                      className="py-4 bg-nature-50 border-transparent rounded-[1.5rem] font-black text-lg focus:bg-white focus:shadow-2xl focus:shadow-nature-100"
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1 flex items-center">
                       <Phone size={12} className="mr-2" /> Connection Handle
                    </label>
                    <Input 
                      name="phone"
                      placeholder="+91 XXXX XXX XXX" 
                      required 
                      className="py-4 bg-nature-50 border-transparent rounded-[1.5rem] font-black text-lg focus:bg-white focus:shadow-2xl focus:shadow-nature-100"
                    />
                 </div>
                 <div className="space-y-2 lg:col-span-1">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1 flex items-center">
                       <MapPin size={12} className="mr-2" /> Node Location
                    </label>
                    <Input 
                      name="location"
                      placeholder="City, State" 
                      required 
                      className="py-4 bg-nature-50 border-transparent rounded-[1.5rem] font-black text-lg focus:bg-white focus:shadow-2xl focus:shadow-nature-100"
                    />
                 </div>
                 <div className="space-y-2 lg:col-span-1">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1 flex items-center">
                       <Mail size={12} className="mr-2" /> Registry Email
                    </label>
                    <Input 
                      name="email"
                      type="email"
                      placeholder="demo@kissan.hub" 
                      required 
                      className="py-4 bg-nature-50 border-transparent rounded-[1.5rem] font-black text-lg focus:bg-white focus:shadow-2xl focus:shadow-nature-100"
                    />
                 </div>
                 <div className="space-y-2 lg:col-span-2">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1 flex items-center">
                       <Lock size={12} className="mr-2" /> Secure Passkey
                    </label>
                    <Input
                      name="password"
                      type="password"
                      placeholder="Create a strong password"
                      required
                      className="py-4 bg-nature-50 border-transparent rounded-[1.5rem] font-black text-lg focus:bg-white focus:shadow-2xl focus:shadow-nature-100"
                    />
                 </div>
              </div>

              <div className="pt-4">
                 <Button 
                   type="submit" 
                   variant="primary" 
                   size="lg" 
                   fullWidth 
                   disabled={loading}
                   className="py-6 rounded-[2rem] text-xl font-black bg-nature-600 hover:bg-nature-700 shadow-3xl shadow-nature-600/30 group/btn"
                 >
                   {loading ? (
                     <div className="flex items-center space-x-3">
                        <Loader2 className="animate-spin" size={24} />
                        <span>Hashing Identity...</span>
                     </div>
                   ) : (
                     <span className="flex items-center justify-center">
                        Initialize Identity Hub <ArrowRight size={24} className="ml-3 group-hover/btn:translate-x-2 transition-premium" />
                     </span>
                   )}
                 </Button>
                 <p className="text-center text-[10px] font-black text-nature-400 uppercase tracking-widest mt-6">Secure 256-bit Registration Protocol</p>
              </div>
           </form>

           <div className="pt-8 border-t border-nature-50 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-sm font-bold text-nature-700/60">Already have a Hub Entry?</p>
              <Link to="/login">
                 <Button variant="ghost" className="text-nature-600 font-black text-xs uppercase tracking-widest border border-nature-100 px-6 py-3 rounded-2xl hover:bg-nature-50 active:scale-95 transition-premium">
                    Access Registry Login
                 </Button>
              </Link>
           </div>
        </div>

      </div>
    </div>
  );
};

// Mock Globe/ShoppingCart for complete code
const Globe = ({ size, className }) => <Building size={size} className={className} />;
const ShoppingCart = ({ size, className }) => <Leaf size={size} className={className} />;

export default Register;
