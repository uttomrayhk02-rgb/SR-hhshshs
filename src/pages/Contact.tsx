import ContactSection from '../components/Contact';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="pt-24">
      <div className="bg-zinc-900 py-20 text-white text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold font-display"
        >
          Contact Us
        </motion.h1>
      </div>
      <ContactSection />
    </div>
  );
}
