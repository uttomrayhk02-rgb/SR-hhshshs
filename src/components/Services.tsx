import { motion } from 'motion/react';
import { Home, Building2, Zap, ClipboardCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES } from '../constants';

const icons: Record<string, any> = {
  Home,
  Building2,
  Zap,
  ClipboardCheck,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand text-white text-[10px] font-black uppercase tracking-widest mb-6 italic">
              Professional Solutions
            </div>
            <h2 className="text-4xl lg:text-7xl font-black text-navy uppercase leading-[0.95] mb-8 italic tracking-tighter">
              Electrical Services <br />
              <span className="text-zinc-300">Tailored to You.</span>
            </h2>
            <p className="text-zinc-500 text-xl font-medium leading-relaxed max-w-2xl">
              From high-urgency reactive repairs to long-term commercial maintenance contracts. 
              We provide the expertise you need, exactly when you need it.
            </p>
          </div>
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-9xl font-black text-zinc-50 leading-none select-none">SERVICES</span>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group p-10 rounded-[40px] bg-zinc-50 hover:bg-navy transition-all duration-500 cursor-default border border-zinc-100 hover:border-navy"
              >
                <div className="w-16 h-16 rounded-2xl bg-white shadow-xl shadow-zinc-200/50 flex items-center justify-center mb-10 group-hover:bg-brand group-hover:text-white transition-all transform group-hover:scale-110 group-hover:-rotate-6">
                  <Icon size={32} strokeWidth={2.5} />
                </div>
                
                <h4 className="text-2xl font-black text-navy group-hover:text-white mb-6 uppercase italic leading-tight">
                  {service.title}
                </h4>
                <p className="text-zinc-500 group-hover:text-zinc-400 mb-10 font-medium leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-4 mb-10">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-navy group-hover:text-white/60">
                      <CheckCircle2 size={14} className="text-brand flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="flex items-center gap-2 text-brand font-black uppercase text-xs tracking-[0.2em] group-hover:text-accent transition-colors pt-4 border-t border-zinc-100 group-hover:border-white/10 w-full group">
                  Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic "How it Works" Overlay Section */}
        <div className="mt-20 lg:mt-32 p-12 lg:p-20 bg-navy rounded-[60px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-brand/10 skew-x-12 translate-x-20" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h3 className="text-4xl lg:text-5xl font-black text-white uppercase italic leading-tight mb-8">
                3 Simple Steps <br />
                <span className="text-brand">To Fix Your Fault</span>
              </h3>
              <div className="space-y-10">
                {[
                  { step: '01', title: 'Call our Urgent Line', desc: 'Speak directly to an engineer about your fault. No receptionists.' },
                  { step: '02', title: 'We Dispatch Immediately', desc: 'Our closest available engineer is sent to your location with all parts.' },
                  { step: '03', title: 'Problem Resolved', desc: 'We fix the issue on-site, test everything, and provide certification.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-3xl font-black text-brand italic">{item.step}</span>
                    <div>
                      <h5 className="text-white font-black uppercase tracking-wider mb-2">{item.title}</h5>
                      <p className="text-zinc-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 w-full aspect-video lg:aspect-square bg-zinc-800 rounded-[40px] overflow-hidden shadow-2xl relative border-8 border-zinc-900 group">
              <img 
                src="https://images.unsplash.com/photo-1590336751349-f6a735feecbb?auto=format&fit=crop&q=80&w=800" 
                alt="Expert repair"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-24 h-24 bg-brand rounded-full flex items-center justify-center text-white shadow-2xl shadow-brand/40 group-hover:scale-110 transition-transform cursor-pointer">
                    <Zap size={40} fill="currentColor" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
