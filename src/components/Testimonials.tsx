import { motion } from 'motion/react';
import { Star, Quote, Zap } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Facility Manager, SouthEast Rail',
    content: 'Fortitude responded to our power fault at 3 AM and had us operational before the morning rush. Their speed and technical precision are unparalleled in London.',
  },
  {
    name: 'Mark Thompson',
    role: 'CEO, High-Tech Logistics',
    content: 'We moved our entire maintenance contract to Fortitude after they saved us thousands in potential downtime. A truly reliable engineering partner.',
  },
  {
    name: 'David Wilson',
    role: 'Residential Property Owner',
    content: 'Excellent smart home integration. They replaced our outdated system with high-performance controls. Clear communication and spotless cleanup.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-zinc-50 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-20 opacity-5">
         <Zap size={400} fill="currentColor" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand text-white text-[10px] font-black uppercase tracking-widest mb-6 italic">
              Trust & Reputation
            </div>
          <h3 className="text-5xl lg:text-7xl font-black text-navy uppercase italic tracking-tighter leading-none mb-8">
            The Voice <br />
            <span className="text-brand">Of Our Clients.</span>
          </h3>
          <p className="text-zinc-500 text-xl font-medium">
            Over 5,000 successful projects delivered with zero compromises on safety or reliability.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-12 rounded-[50px] bg-white border border-zinc-100 shadow-xl relative group hover:bg-navy transition-all duration-500"
            >
              <div className="absolute top-10 right-12 text-brand group-hover:text-white/10 transition-colors">
                <Quote size={60} fill="currentColor" />
              </div>
              
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" className="text-accent" />
                ))}
              </div>
              
              <p className="text-xl font-medium leading-relaxed mb-12 text-zinc-600 group-hover:text-white transition-colors italic">
                "{t.content}"
              </p>
              
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-zinc-100 group-hover:bg-brand flex items-center justify-center text-zinc-400 group-hover:text-white transition-all font-black text-xs uppercase">
                    {t.name[0]}
                 </div>
                 <div>
                    <h4 className="font-black text-navy group-hover:text-white uppercase leading-none mb-1">{t.name}</h4>
                    <p className="text-[10px] font-black text-zinc-400 group-hover:text-brand uppercase tracking-widest">{t.role}</p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
