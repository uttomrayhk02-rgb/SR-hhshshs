import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquareText } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-navy relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand/5 -skew-x-12 translate-x-32" />
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="bg-white rounded-[60px] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.3)] flex flex-col lg:flex-row">
          {/* Info Side */}
          <div className="lg:w-2/5 border-r border-zinc-100 p-12 lg:p-20 bg-zinc-50/50">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand text-white text-[10px] font-black uppercase tracking-widest mb-8 italic">
              Connect with us
            </div>
            <h3 className="text-5xl font-black text-navy uppercase italic tracking-tighter leading-none mb-8">
              Let's Fix Your <br />
              <span className="text-brand">Fault Today.</span>
            </h3>
            <p className="text-zinc-500 font-medium text-lg leading-relaxed mb-12">
              For immediate assistance, please call our 24/7 reactive support line. For planned work, fill out the form and we'll be in touch within 2 hours.
            </p>
            
            <div className="space-y-10">
              <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-brand rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-xl shadow-brand/20">
                  <Phone size={28} fill="currentColor" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Emergency Dispatch</p>
                  <p className="text-2xl font-black text-navy italic">{CONTACT_INFO.phone}</p>
                </div>
              </a>
              
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-navy rounded-2xl flex items-center justify-center text-white">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Email Enquiries</p>
                  <p className="text-xl font-bold text-navy">{CONTACT_INFO.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-zinc-800 rounded-2xl flex items-center justify-center text-white">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Operational Area</p>
                  <p className="text-xl font-bold text-navy">{CONTACT_INFO.address}</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Form Side */}
          <div className="lg:w-3/5 p-12 lg:p-20">
            <h4 className="flex items-center gap-3 text-2xl font-black text-navy uppercase italic mb-10">
              <MessageSquareText className="text-brand" /> Request a Callback
            </h4>
            
            <form className="grid sm:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-zinc-400 uppercase tracking-widest pl-2 font-display">Your Full Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. John Miller"
                  className="w-full px-8 py-5 rounded-2xl bg-zinc-50 border border-zinc-100 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-bold text-navy"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black text-zinc-400 uppercase tracking-widest pl-2 font-display">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="e.g. 020 1234 5678"
                  className="w-full px-8 py-5 rounded-2xl bg-zinc-50 border border-zinc-100 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-bold text-navy"
                />
              </div>
              <div className="sm:col-span-2 space-y-3">
                <label className="text-[11px] font-black text-zinc-400 uppercase tracking-widest pl-2 font-display">Nature of Enquiry</label>
                <select className="w-full px-8 py-5 rounded-2xl bg-zinc-50 border border-zinc-100 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-bold text-navy appearance-none">
                  <option>Emergency Reactive Support</option>
                  <option>Commercial Maintenance</option>
                  <option>Testing & Certification (EICR)</option>
                  <option>Domestic Project</option>
                  <option>Other Enquiry</option>
                </select>
              </div>
              <div className="sm:col-span-2 space-y-3">
                <label className="text-[11px] font-black text-zinc-400 uppercase tracking-widest pl-2 font-display">Notes / Fault Details</label>
                <textarea 
                  rows={4} 
                  placeholder="Briefly describe the issue or project..."
                  className="w-full px-8 py-5 rounded-2xl bg-zinc-50 border border-zinc-100 focus:border-brand focus:ring-4 focus:ring-brand/5 outline-none transition-all font-bold text-navy resize-none"
                />
              </div>
              
              <div className="sm:col-span-2">
                <button 
                  type="submit"
                  className="w-full bg-brand text-white py-6 rounded-2xl font-black uppercase text-lg tracking-widest flex items-center justify-center gap-3 hover:bg-navy transition-all shadow-xl shadow-brand/20 active:scale-95"
                >
                  Send Enquiry Now <Send size={20} />
                </button>
                <p className="text-center text-[10px] font-bold text-zinc-400 uppercase mt-4 tracking-widest italic flex items-center justify-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" /> Same day response guaranteed
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
