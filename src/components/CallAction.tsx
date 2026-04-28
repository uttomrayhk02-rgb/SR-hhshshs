import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, X, MessageSquare, Zap } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function CallAction() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasAutoTriggered, setHasAutoTriggered] = useState(false);
  const [showNudge, setShowNudge] = useState(false);

  useEffect(() => {
    // Show the nudge after 3 seconds as a soft reminder
    const nudgeTimer = setTimeout(() => {
      setShowNudge(true);
    }, 3000);

    const handleScroll = () => {
      if (hasAutoTriggered) return;

      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100;

      // Trigger the main popup when user reaches 50% of the page
      if (scrollPercent > 50) {
        setIsOpen(true);
        setHasAutoTriggered(true);
        setShowNudge(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(nudgeTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasAutoTriggered]);

  return (
    <>
      {/* Floating Button & Nudge */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col items-end gap-4">
        <AnimatePresence>
          {showNudge && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.8 }}
              className="bg-navy p-5 rounded-[24px] shadow-2xl border border-white/10 flex items-center gap-4 mb-2 text-white"
            >
              <div className="w-12 h-12 bg-brand rounded-full flex items-center justify-center text-white shadow-lg shadow-brand/20">
                <Zap size={24} fill="currentColor" />
              </div>
              <div className="pr-4">
                <p className="text-sm font-black uppercase tracking-tight leading-none mb-1">Power Fault?</p>
                <p className="text-[10px] font-bold text-accent uppercase tracking-widest leading-none">Engineer available now</p>
              </div>
              <button 
                onClick={() => setShowNudge(false)} 
                className="p-1 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-colors"
                title="Close"
              >
                <X size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="bg-brand text-white h-16 px-8 rounded-2xl shadow-2xl shadow-brand/40 flex items-center gap-3 group overflow-hidden border-2 border-white/20"
        >
          <Phone size={24} className="group-hover:rotate-12 transition-transform" />
          <span className="font-black uppercase tracking-widest text-sm italic">
            Emergency Dispatch
          </span>
        </motion.button>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-navy/95 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              className="relative w-full max-w-lg bg-white rounded-[50px] overflow-hidden shadow-2xl border-8 border-navy/5"
            >
              <div className="bg-brand p-12 text-white relative h-56 flex flex-col justify-end">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="absolute top-8 right-8 w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-white text-white hover:text-brand transition-all shadow-xl"
                >
                  <X size={24} />
                </button>
                <div className="w-16 h-16 bg-navy rounded-3xl flex items-center justify-center mb-6 absolute top-12 left-12 border-4 border-white">
                  <Zap size={32} className="text-accent" fill="currentColor" />
                </div>
                <h3 className="text-4xl font-black uppercase italic tracking-tighter leading-none mb-2">Speak to an <br /> Engineer Now</h3>
                <p className="font-bold uppercase text-[10px] tracking-[0.2em] opacity-80">Skip the Queue - Instant Dispatch Available</p>
              </div>

              <div className="p-10 space-y-4">
                <a 
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-6 p-8 bg-zinc-50 rounded-[35px] group hover:bg-navy hover:text-white transition-all border border-zinc-100"
                >
                  <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-brand transition-all shadow-xl shadow-brand/20">
                    <Phone size={32} fill="currentColor" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black opacity-40 uppercase tracking-widest leading-none mb-2">Direct Emergency Line</div>
                    <div className="text-3xl font-black italic">{CONTACT_INFO.phone}</div>
                  </div>
                </a>

                <a 
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-6 p-8 bg-zinc-50 rounded-[35px] group hover:bg-brand hover:text-white transition-all border border-zinc-100"
                >
                  <div className="w-16 h-16 bg-zinc-200 rounded-2xl flex items-center justify-center text-zinc-500 group-hover:bg-white group-hover:text-brand transition-all">
                    <MessageSquare size={32} />
                  </div>
                  <div>
                    <div className="text-[10px] font-black opacity-40 uppercase tracking-widest leading-none mb-2">Electronic Mail</div>
                    <div className="text-2xl font-black italic">urgent@fortitude.co.uk</div>
                  </div>
                </a>

                <div className="pt-6 text-center">
                  <div className="inline-flex items-center gap-2 text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em] bg-zinc-50 px-6 py-2 rounded-full border border-zinc-100">
                    <span className="w-2 h-2 rounded-full bg-brand animate-ping" />
                    London Regional Dispatch Active
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
