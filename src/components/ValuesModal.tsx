'use client';

import { motion, AnimatePresence } from 'motion/react';
import { X, Award, ShieldCheck, Heart } from 'lucide-react';

interface ValuesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ValuesModal({ isOpen, onClose }: ValuesModalProps) {
  if (!isOpen) return null;

  const coreValues = [
    {
      title: 'Academic Excellence',
      description: 'We do not believe in short-cuts. We build foundation models from the ground-up, ensuring conceptual accuracy that stands strong during lifelong examinations.',
      icon: Award,
      color: '#d1a720',
      bgColor: '#ffe08f/15'
    },
    {
      title: 'Digital-First Pedagogy',
      description: 'Utilizing smart lecture boards, animated diagrams, and real-time screen evaluations in the classroom to map complex scientific paradigms cleanly.',
      icon: ShieldCheck,
      color: '#006a61',
      bgColor: '#cee5ff/10'
    },
    {
      title: 'Mentorship and Empathy',
      description: 'Our educators are mentors first. We identify personal scoring thresholds, address high-stress examination friction, and maintain emotional support counters.',
      icon: Heart,
      color: '#ba1a1a',
      bgColor: '#ffdad6/20'
    }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#1a1a2e]/70 backdrop-blur-sm"
        />

        {/* Modal content box */}
        <motion.div
          initial={{ scale: 0.95, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 15, opacity: 0 }}
          className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-[#1c6296]/20 z-10 p-6 md:p-8"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 rounded-full p-1.5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-6">
            <h3 className="font-display text-2xl font-bold text-[#1c6296]">
              Our Core Values
            </h3>
            <p className="text-sm font-sans text-gray-500 mt-1">
              Shaping Kerala's brightest academic futures since 2010
            </p>
          </div>

          <div className="space-y-5">
            {coreValues.map((value, idx) => {
              const IconComp = value.icon;
              return (
                <div key={idx} className="flex gap-4 p-4 bg-[#fcf8ff] rounded-xl border border-gray-100 items-start">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#ffffff', border: `1px solid ${value.color}40`, color: value.color }}
                  >
                    <IconComp className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-[#1c1c2e] text-base">
                      {value.title}
                    </h4>
                    <p className="text-xs md:text-sm text-gray-600 mt-1 font-sans leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-gray-100 flex justify-end">
            <button
              onClick={onClose}
              className="bg-[#1c6296] text-white px-5 py-2 rounded-lg font-bold text-sm hover:scale-102 active:scale-95 transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
