import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';

export default function Hero() {
  return (
    <section className="relative pt-32 lg:pt-48 pb-20 overflow-hidden bg-navy">
      {/* Dynamic Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,36,0.3),transparent_70%)]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand/30 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2 mb-8">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-navy bg-zinc-800 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="" />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1 text-accent ml-2">
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
                <Star size={14} fill="currentColor" />
              </div>
              <span className="text-white/60 text-xs font-bold uppercase tracking-widest px-2">
                500+ Local Reviews
              </span>
            </div>

            <h1 className="text-5xl lg:text-8xl font-black leading-[0.95] text-white uppercase mb-8 italic tracking-tighter">
              First to Respond <br />
              <span className="text-brand">First to Fix</span>
            </h1>
            
            <p className="text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed font-medium">
              Stuck with an electrical emergency in London or Home Counties? 
              Our certified engineers are <span className="text-white font-bold underline decoration-brand underline-offset-4 tracking-tight">dispatched within minutes</span> to restore your power.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <a 
                href={`tel:${CONTACT_INFO.phone}`}
                className="bg-brand text-white px-10 py-6 rounded-xl font-black text-xl uppercase flex items-center gap-3 hover:bg-brand-dark transition-all scale-100 hover:scale-105 shadow-2xl shadow-brand/40 w-full sm:w-auto justify-center animate-pulse"
              >
                <Zap size={24} fill="currentColor" /> Emergency? Call Now
              </a>
              <Link 
                to="/what-we-do" 
                className="text-white font-black uppercase tracking-widest text-sm flex items-center gap-2 hover:text-brand transition-colors border-b-2 border-white/10 pb-1"
              >
                View Services <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { label: 'Fast Response', icon: Zap },
                { label: 'Fully Qualified', icon: ShieldCheck },
                { label: 'Fair Pricing', icon: Star },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-zinc-400 font-bold uppercase text-[10px] tracking-widest">
                  <item.icon size={16} className="text-brand" />
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-brand opacity-20 blur-3xl group-hover:opacity-40 transition-opacity" />
              <div className="relative aspect-square rounded-[60px] overflow-hidden border-8 border-zinc-800 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=600" 
                  alt="Quick dispatch electrician"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                    <div className="text-accent text-3xl font-black mb-1 leading-none italic uppercase">
                      45 Mins
                    </div>
                    <div className="text-white text-xs font-black uppercase tracking-[0.2em] opacity-60">
                      Average Response Time
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
