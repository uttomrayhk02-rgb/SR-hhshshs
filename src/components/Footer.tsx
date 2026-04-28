import { Zap, Heart, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND, CONTACT_INFO } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-navy pt-24 pb-12 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-12 gap-16 pb-20">
          {/* Brand Col */}
          <div className="lg:col-span-5">
             <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
                <Zap size={22} fill="currentColor" />
              </div>
              <span className="font-display text-2xl font-black tracking-tighter uppercase leading-none">
                {BRAND.name} <span className="text-brand">Electrical</span>
              </span>
            </Link>
            <p className="text-zinc-400 max-w-sm text-lg font-medium leading-relaxed mb-10">
              Leading the way in reactive electrical engineering. We provide fast-response solutions for homes and businesses across the South East.
            </p>
            <div className="flex gap-4">
              {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map(social => (
                <div key={social} className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-brand hover:text-white hover:border-brand transition-all cursor-pointer">
                  <span className="text-[10px] font-black uppercase tracking-widest">{social[0]}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Links Col */}
          <div className="lg:col-span-3">
            <h5 className="text-sm font-black uppercase tracking-[0.2em] mb-10 text-zinc-500 italic">Navigation</h5>
            <ul className="space-y-6 text-zinc-300 font-bold text-sm uppercase tracking-wider">
              <li><Link to="/what-we-do" className="hover:text-brand transition-colors">Our Services</Link></li>
              <li><Link to="/about-us" className="hover:text-brand transition-colors">About Us</Link></li>
              <li><Link to="/projects" className="hover:text-brand transition-colors">Work Portfolio</Link></li>
              <li><Link to="/reviews" className="hover:text-brand transition-colors">Client Reviews</Link></li>
              <li><Link to="/faqs" className="hover:text-brand transition-colors">Common FAQs</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-brand transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          
          {/* Contact Col */}
          <div className="lg:col-span-4">
            <h5 className="text-sm font-black uppercase tracking-[0.2em] mb-10 text-zinc-500 italic">Contact Center</h5>
            <div className="space-y-8">
               <div className="flex items-start gap-4">
                  <Phone size={20} className="text-brand mt-1" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Direct Callback</p>
                    <p className="text-2xl font-black italic">{CONTACT_INFO.phone}</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <Mail size={20} className="text-brand mt-1" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Electronic Mail</p>
                    <p className="text-lg font-bold">{CONTACT_INFO.email}</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-brand mt-1" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-1">Regional Office</p>
                    <p className="text-zinc-400 font-medium">{CONTACT_INFO.address}</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <p className="text-zinc-500 text-xs font-black uppercase tracking-widest">
            © {new Date().getFullYear()} {BRAND.name} Electrical Engineering. all rights reserved. NICEIC #123456.
          </p>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-black uppercase tracking-widest">
            Expertly crafted <Heart size={12} className="text-brand fill-current" /> by engineering specialists
          </div>
        </div>
      </div>
    </footer>
  );
}
