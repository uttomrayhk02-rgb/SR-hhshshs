import { motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: "Do you offer emergency call-outs?",
    answer: "Yes, we offer 24/7 emergency electrical services for both residential and commercial clients across our service area."
  },
  {
    question: "How often should I have an EICR test?",
    answer: "For rental properties, an EICR is required every 5 years or at the start of a new tenancy. For homeowners, every 10 years is recommended."
  },
  {
    question: "Are you NICEIC certified?",
    answer: "Yes, Fortitude Electrical is a fully approved NICEIC contractor, ensuring all our work meets the highest safety standards."
  },
  {
    question: "What areas do you cover?",
    answer: "We are based in High Wycombe and serve the Home Counties, including Buckinghamshire, Berkshire, and London."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="pt-24">
      <div className="bg-zinc-900 py-20 text-white text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold font-display"
        >
          Frequently Asked Questions
        </motion.h1>
      </div>
      
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-zinc-100 rounded-3xl overflow-hidden">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-zinc-50 transition-colors"
                >
                  <span className="text-lg font-bold">{faq.question}</span>
                  {openIndex === i ? <Minus className="text-brand" /> : <Plus className="text-brand" />}
                </button>
                {openIndex === i && (
                  <div className="p-6 pt-0 text-zinc-600 leading-relaxed bg-zinc-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
