import AboutSection from '../components/About';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-24">
      <div className="bg-zinc-900 py-20 text-white text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold font-display"
        >
          About Us
        </motion.h1>
      </div>
      <AboutSection />
      <section className="py-20 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Our Commitment</h2>
          <p className="text-zinc-600 text-lg leading-relaxed">
            At Fortitude Electrical, we believe in building long-term relationships with our clients through 
            transparency, safety, and superior craftsmanship. Our team is fully qualified and stays up-to-date 
            with the latest industry standards to ensure every job is done right the first time.
          </p>
        </div>
      </section>
    </div>
  );
}
