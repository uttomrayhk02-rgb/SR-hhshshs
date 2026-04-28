import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Clock } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND, CONTACT_INFO } from '../constants';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 shadow-sm transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-navy text-white text-[11px] font-bold py-2 px-4 uppercase tracking-wider">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-accent" />
              Available 24 Hours / 7 Days
            </span>
            <span className="hidden md:flex items-center gap-1.5 opacity-80">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              NICEIC Approved Contractor
            </span>
          </div>
          <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-2 hover:text-accent transition-colors">
            <Phone size={12} className="text-accent" />
            <span className="hidden sm:inline">Call Us:</span> {CONTACT_INFO.phone}
          </a>
        </div>
      </div>

      <nav className="bg-white border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex flex-col group">
            <span className="font-display text-2xl font-black tracking-tighter uppercase leading-none text-navy group-hover:text-brand transition-colors">
              {BRAND.name} <span className="text-brand group-hover:text-navy transition-colors">Electrical</span>
            </span>
            <div className="flex items-center gap-1 mt-1">
              <span className="w-8 h-[2px] bg-brand group-hover:w-full transition-all duration-500" />
              <span className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] whitespace-nowrap">
                Engineering Excellence
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8 font-black text-[13px] text-zinc-800 uppercase tracking-wide">
            <Link to="/what-we-do" className="hover:text-brand transition-colors">Our Services</Link>
            <Link to="/about-us" className="hover:text-brand transition-colors">About Us</Link>
            <Link to="/projects" className="hover:text-brand transition-colors">Work Portfolio</Link>
            <Link to="/reviews" className="hover:text-brand transition-colors">Reviews</Link>
            <Link 
              to="/contact-us" 
              className="bg-brand text-white px-6 py-4 rounded-lg hover:bg-navy transition-all shadow-xl shadow-brand/20 flex items-center gap-2 group"
            >
              Get a Free Quote <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <button className="lg:hidden p-2 text-navy" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, translateY: -20 }}
            animate={{ opacity: 1, translateY: 0 }}
            exit={{ opacity: 0, translateY: -20 }}
            className="lg:hidden absolute top-[112px] left-0 w-full bg-navy text-white shadow-2xl z-40 border-t border-white/5"
          >
            <div className="p-8 flex flex-col gap-6 font-black uppercase text-sm tracking-widest">
              <Link to="/what-we-do" onClick={() => setIsOpen(false)} className="hover:text-accent">Our Services</Link>
              <Link to="/about-us" onClick={() => setIsOpen(false)} className="hover:text-accent">About Us</Link>
              <Link to="/projects" onClick={() => setIsOpen(false)} className="hover:text-accent">Portfolio</Link>
              <Link to="/reviews" onClick={() => setIsOpen(false)} className="hover:text-accent">Client Reviews</Link>
              <Link to="/faqs" onClick={() => setIsOpen(false)} className="hover:text-accent">FAQs</Link>
              <Link 
                to="/contact-us" 
                onClick={() => setIsOpen(false)}
                className="bg-brand text-white p-5 rounded-lg text-center shadow-lg active:scale-95 transition-all mt-4"
              >
                Request a Callback
              </Link>
              <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center justify-center gap-3 text-accent text-2xl py-4 border-t border-white/10 mt-2">
                <Phone fill="currentColor" size={24} /> {CONTACT_INFO.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
