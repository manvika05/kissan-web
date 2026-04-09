import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMockData } from '../context/MockDataContext';
import { ShieldCheck, User, ArrowRight, Leaf, Info, Loader2 } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useMockData() || {};
  const [role, setRole] = useState('buyer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email') || '').trim();
    const password = String(formData.get('password') || '').trim();

    try {
      await login?.(role, { email, password });
      navigate(role === 'farmer' ? '/farmer/dashboard' : role === 'admin' ? '/admin' : '/marketplace');
    } catch (err) {
      setError(err?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 flex items-center justify-center p-6 bg-nature-50/50 font-sans animate-fade-in selection:bg-nature-500 selection:text-white">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[4rem] shadow-[0_64px_120px_-30px_rgba(20,93,43,0.1)] overflow-hidden border border-nature-100 group">
        
        {/* Visual Brand Column */}
        <div className="hidden lg:block relative overflow-hidden bg-substrate-100 p-20 text-nature-900 flex flex-col justify-between border-r border-nature-100">
           <div className="absolute top-0 right-0 w-1/2 h-full bg-nature-100/70 -skew-x-12 transform translate-x-32 pointer-events-none"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-nature-300/20 rounded-full blur-[100px] pointer-events-none"></div>
           
           <div className="relative z-10 space-y-10 animate-slide-up">
              <Link to="/" className="flex items-center space-x-3 group/logo">
                 <div className="bg-nature-600 rounded-2xl p-2.5 flex items-center justify-center shadow-2xl group-hover/logo:scale-110 transition-premium">
                    <Leaf className="text-white h-8 w-8" />
                 </div>
                 <span className="font-black text-3xl tracking-tighter">
                   Kissan<span className="text-nature-600 group-hover/logo:text-nature-700 transition-premium">Portal</span>
                 </span>
              </Link>
              
              <div className="space-y-6">
                 <h2 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight">
                    Secure <br /> Network <br /> <span className="text-nature-700">Access</span>
                 </h2>
                 <p className="text-xl text-nature-800 font-medium leading-relaxed max-w-sm">
                    Connecting decentralized agricultural nodes across the nation under enterprise-grade encryption.
                 </p>
              </div>
           </div>

           <div className="relative z-10 flex items-center space-x-6 p-8 bg-white/80 rounded-3xl border border-nature-100 backdrop-blur-md">
              <ShieldCheck className="text-nature-600" size={32} />
              <p className="text-xs font-bold text-nature-900 leading-relaxed">Identity verification active. All session mutations are hashed and logged for security.</p>
           </div>
        </div>

        {/* Auth Interaction Column */}
        <div className="p-10 md:p-20 lg:p-24 flex flex-col justify-center space-y-12">
           <div className="space-y-2">
              <h1 className="text-4xl md:text-5xl font-black text-nature-950 tracking-tighter leading-none uppercase tracking-widest text-[10px]">Registry <span className="text-nature-600">Entry</span></h1>
              <p className="text-lg text-nature-700/60 font-medium">Identify your role to initialize the portal session.</p>
              {error && <p className="text-sm text-red-600 font-bold">{error}</p>}
           </div>

           <form onSubmit={handleLogin} className="space-y-10">
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-nature-700 uppercase tracking-widest ml-1">Account Protocol</label>
                 <div className="grid grid-cols-3 gap-4">
                    {['farmer', 'buyer', 'admin'].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`
                          py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-premium border-2
                          ${role === r 
                            ? 'bg-nature-600 text-white border-nature-700 shadow-2xl scale-[1.02] shadow-nature-600/30' 
                            : 'bg-nature-50 text-nature-700 border-nature-100 hover:bg-nature-100 hover:text-nature-900'}
                        `}
                      >
                        {r}
                      </button>
                    ))}
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest ml-1">Portal Handle / Email</label>
                    <Input 
                      name="email"
                      placeholder="demo@kissan.hub" 
                      defaultValue="demo@user.com"
                      required 
                      className="py-4 bg-nature-50 border-transparent rounded-[1.5rem] font-black text-lg focus:bg-white focus:shadow-2xl focus:shadow-nature-100"
                    />
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between items-center ml-1">
                       <label className="text-[10px] font-black text-nature-400 uppercase tracking-widest">Secret Hash / PIN</label>
                       <button type="button" className="text-[10px] font-black text-nature-600 uppercase tracking-widest hover:text-nature-950 transition-premium">Reset Access</button>
                    </div>
                    <Input 
                      name="password"
                      type="password" 
                      defaultValue="password"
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
                        <span>Initializing Node...</span>
                     </div>
                   ) : (
                     <span className="flex items-center justify-center">
                        Commence Login <ArrowRight size={24} className="ml-3 group-hover/btn:translate-x-2 transition-premium" />
                     </span>
                   )}
                 </Button>
              </div>
           </form>

           <div className="pt-8 border-t border-nature-50 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-sm font-bold text-nature-700/60">New to the network?</p>
              <Link to="/signup">
                 <Button variant="ghost" className="text-nature-600 font-black text-xs uppercase tracking-widest border border-nature-100 px-6 py-3 rounded-2xl hover:bg-nature-50 active:scale-95 transition-premium">
                    Register Identity Hub
                 </Button>
              </Link>
           </div>
           
           <div className="flex items-center justify-center space-x-3 text-[10px] font-black text-nature-700 uppercase tracking-widest text-center mt-4">
              <Info size={14} className="text-nature-600" />
              <span>Demo credentials automatically populated</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
