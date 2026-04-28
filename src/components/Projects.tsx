import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  { id: 1, title: 'Retail Center Full Rewire', category: 'Commercial', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600' },
  { id: 2, title: 'Luxury Estate Automation', category: 'Residential', image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=600' },
  { id: 3, title: 'Data Center Safety Systems', category: 'Industrial', image: 'https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&q=80&w=600' },
  { id: 4, title: 'High-End Apartment Fit-out', category: 'Residential', image: 'https://images.unsplash.com/photo-1556911228-e59f2010168b?auto=format&fit=crop&q=80&w=600' },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-10">
          <div className="max-w-3xl">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-6 italic">
              Proven Results
            </div>
            <h3 className="text-5xl lg:text-7xl font-black text-navy uppercase italic tracking-tighter leading-none mb-8">
              Technical <br />
              <span className="text-brand">Portfolio.</span>
            </h3>
            <p className="text-zinc-500 text-xl font-medium leading-relaxed max-w-xl">
              We take pride in every termination. Explore our recent electrical engineering projects across diverse sectors.
            </p>
          </div>
          <button className="px-10 py-5 bg-navy text-white font-black uppercase tracking-widest text-xs rounded-xl hover:bg-brand transition-all flex items-center gap-2">
            View All Work <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[500px] rounded-[50px] overflow-hidden shadow-2xl border-4 border-zinc-50"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-2 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-x-6 bottom-6 translate-y-4 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                <div className="bg-white/90 backdrop-blur-md p-8 rounded-[35px] border border-white shadow-2xl flex justify-between items-end">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand mb-2 block italic">{project.category}</span>
                    <h4 className="text-xl font-black text-navy leading-none">{project.title}</h4>
                  </div>
                  <div className="w-12 h-12 bg-navy rounded-2xl flex items-center justify-center text-white">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
