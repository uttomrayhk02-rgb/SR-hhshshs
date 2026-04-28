import { motion } from 'motion/react';
import { Target, Zap, Shield, Award } from 'lucide-react';

const stats = [
  { label: 'Avg Respons', value: '45m' },
  { label: 'Total Projects', value: '5k+' },
  { label: 'Safety Record', value: '100%' },
  { label: 'Engineers', value: '25+' },
];

export default function About() {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand/5 rounded-full blur-3xl" />
            <div className="grid grid-cols-2 gap-6 relative">
               <div className="space-y-6">
                  <div className="aspect-[4/5] rounded-[40px] overflow-hidden border-4 border-zinc-50 shadow-2xl skew-y-3">
                    <img 
                      src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=400" 
                      alt=""
                      className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0 duration-700"
                    />
                  </div>
               </div>
               <div className="space-y-6 pt-16">
                  <div className="aspect-[4/5] rounded-[40px] overflow-hidden border-4 border-zinc-50 shadow-2xl -skew-y-3">
                    <img 
                      src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400" 
                      alt=""
                      className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0 duration-700"
                    />
                  </div>
               </div>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-navy rounded-[30px] flex items-center justify-center text-accent shadow-2xl z-20 border-4 border-white rotate-12">
               <Zap size={48} fill="currentColor" />
            </div>
          </div>

          <div className="text-navy">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-6 italic">
              Our Legacy
            </div>
            <h2 className="text-5xl lg:text-7xl font-black uppercase italic leading-[0.95] mb-8 tracking-tighter">
              Engineering <br />
              <span className="text-brand">With Integrity.</span>
            </h2>
            <p className="text-zinc-600 text-lg font-medium leading-relaxed mb-10 max-w-xl">
              Fortitude Electrical wasn't built in a day. We've spent over a decade refining our processes, 
              investing in the best technology, and hiring engineers who care about safety as much as speed.
              Today, we are the first choice for complex reactive electrical work.
            </p>

            <div className="grid grid-cols-2 gap-10 mb-12">
               <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                      <Target size={20} />
                    </div>
                    <span className="font-black uppercase tracking-wider text-sm italic">Mission First</span>
                  </div>
                  <p className="text-sm text-zinc-500">Every job is treated with the highest priority, no matter the scale.</p>
               </div>
               <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                      <Shield size={20} />
                    </div>
                    <span className="font-black uppercase tracking-wider text-sm italic">Zero Compromise</span>
                  </div>
                  <p className="text-sm text-zinc-500">Safety is locked-in. Fully insured up to £10m and strictly certified.</p>
               </div>
            </div>
            
            <div className="bg-navy p-8 rounded-[40px] grid grid-cols-2 sm:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-black text-white italic mb-1">{stat.value}</div>
                  <div className="text-[9px] font-black text-brand uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
