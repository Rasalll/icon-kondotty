'use client';

import { useEffect } from 'react';
import { GalleryItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ items, activeIndex, onClose, onNavigate }: LightboxProps) {
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex]);

  if (activeIndex === null) return null;

  const currentItem = items[activeIndex];

  const handlePrev = () => {
    const prevIndex = activeIndex === 0 ? items.length - 1 : activeIndex - 1;
    onNavigate(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = activeIndex === items.length - 1 ? 0 : activeIndex + 1;
    onNavigate(nextIndex);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />

        {/* Floating Header */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10 text-white pointer-events-none">
          <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <ImageIcon className="w-4 h-4 text-[#ffe08f]" />
            <span>
              {currentItem.category} ({activeIndex + 1} / {items.length})
            </span>
          </div>
          <button
            onClick={onClose}
            className="bg-black/30 hover:bg-black/60 pointer-events-auto rounded-full p-2.5 transition-transform hover:scale-105 active:scale-95 text-white/90 hover:text-white cursor-pointer hover:rotate-90 duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Box */}
        <div className="relative w-full max-w-4xl max-h-[80vh] flex flex-col justify-center items-center z-10">
          <motion.img
            key={currentItem.imageUrl}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            src={currentItem.imageUrl}
            alt={currentItem.description}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
          />

          {/* Caption */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full text-center mt-4 bg-black/40 backdrop-blur-md p-4 rounded-xl text-white/90 font-sans text-sm md:text-base max-w-2xl border border-white/5"
          >
            <p className="font-semibold text-[#ffe08f] tracking-wide mb-1 uppercase text-xs">
              {currentItem.category}
            </p>
            <p className="font-normal text-white/80 leading-relaxed text-xs md:text-sm">
              {currentItem.description}
            </p>
          </motion.div>
        </div>

        {/* Navigations */}
        <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
          <button
            onClick={handlePrev}
            className="w-12 h-12 bg-white/10 hover:bg-white/20 hover:scale-110 active:scale-90 text-white rounded-full flex items-center justify-center shadow-lg transition-transform pointer-events-auto cursor-pointer focus:outline-none"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 bg-white/10 hover:bg-white/20 hover:scale-110 active:scale-90 text-white rounded-full flex items-center justify-center shadow-lg transition-transform pointer-events-auto cursor-pointer focus:outline-none"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      </div>
    </AnimatePresence>
  );
}
