import ServicesSection from '../components/Services';
import { motion } from 'motion/react';

export default function Services() {
  return (
    <div className="pt-24">
      <div className="bg-brand py-20 text-white text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold font-display"
        >
          What We Do
        </motion.h1>
      </div>
      <ServicesSection />
    </div>
  );
}
