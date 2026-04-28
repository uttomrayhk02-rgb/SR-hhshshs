import { motion } from 'motion/react';

export default function PrivacyPolicy() {
  return (
    <div className="pt-24">
      <div className="bg-zinc-900 py-20 text-white text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold font-display"
        >
          Privacy Policy
        </motion.h1>
      </div>
      
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 prose prose-zinc">
          <h2 className="text-2xl font-bold mb-6">Introduction</h2>
          <p className="text-zinc-600 mb-8 leading-relaxed">
            At Fortitude Electrical, we are committed to protecting your privacy and ensuring your personal information is handled in a safe and responsible manner.
          </p>
          
          <h3 className="text-xl font-bold mb-4">Information We Collect</h3>
          <p className="text-zinc-600 mb-8 leading-relaxed">
            We may collect personal information such as your name, email address, phone number, and address when you contact us for our services.
          </p>
          
          <h3 className="text-xl font-bold mb-4">How We Use Your Information</h3>
          <p className="text-zinc-600 mb-8 leading-relaxed">
            Your information is used solely to provide and improve our services, respond to inquiries, and comply with legal obligations.
          </p>
          
          <h3 className="text-xl font-bold mb-4">Third-Party Sharing</h3>
          <p className="text-zinc-600 mb-8 leading-relaxed">
            We do not sell or lease your personal data to third parties. We may share information with trusted partners who assist us in operating our business.
          </p>
        </div>
      </section>
    </div>
  );
}
