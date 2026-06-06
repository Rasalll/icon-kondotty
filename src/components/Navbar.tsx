'use client';

import { useState, useEffect } from 'react';
import { School, Menu, X, ArrowUpRight, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onShowInquiries: () => void;
  inquiryCount: number;
}

export default function Navbar({ onShowInquiries, inquiryCount }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Track active section
      const sections = ['courses', 'about', 'gallery', 'location'];
      let currentSection = 'hero';
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPosition && el.offsetTop + el.offsetHeight > scrollPosition) {
          currentSection = section;
          break;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1c6296]/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="flex justify-between items-center w-full px-4 md:px-10 max-w-7xl mx-auto">
        {/* Logo and Brand */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center cursor-pointer group"
        >
          <img 
            src="/images/main-icon-removebg-preview.png" 
            alt="Icon Tuition Center" 
            className="h-12 md:h-16 object-contain transform transition-transform group-hover:scale-105 duration-200" 
          />
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex gap-8 items-center">
          <button
            onClick={() => handleNavClick('courses')}
            className={`font-sans text-sm font-semibold transition-colors duration-200 cursor-pointer ${
              activeSection === 'courses' ? 'text-[#ffe08f]' : 'text-white/80 hover:text-white'
            }`}
          >
            Courses
          </button>

          <button
            onClick={() => handleNavClick('about')}
            className={`font-sans text-sm font-semibold transition-colors duration-200 cursor-pointer ${
              activeSection === 'about' ? 'text-[#ffe08f]' : 'text-white/80 hover:text-white'
            }`}
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('gallery')}
            className={`font-sans text-sm font-semibold transition-colors duration-200 cursor-pointer ${
              activeSection === 'gallery' ? 'text-[#ffe08f]' : 'text-white/80 hover:text-white'
            }`}
          >
            Gallery
          </button>
          <button
            onClick={() => handleNavClick('location')}
            className={`font-sans text-sm font-semibold transition-colors duration-200 cursor-pointer ${
              activeSection === 'location' ? 'text-[#ffe08f]' : 'text-white/80 hover:text-white'
            }`}
          >
            Location
          </button>

          {/* Inquiry Indicator Badge */}
          {inquiryCount > 0 && (
            <button
              onClick={onShowInquiries}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-[#ffe08f] font-semibold text-xs py-1.5 px-3 rounded-full hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Track ({inquiryCount})</span>
            </button>
          )}

          <button
            onClick={() => handleNavClick('location')}
            className="flex items-center gap-1 bg-[#d1a720] text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:scale-[1.03] hover:shadow-md transition-all active:scale-95 cursor-pointer ml-2"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Action Toggle & Inquiry Indicator Badge */}
        <div className="flex items-center gap-3 md:hidden">
          {inquiryCount > 0 && (
            <button
              onClick={onShowInquiries}
              className="flex items-center justify-center bg-white/10 text-[#ffe08f] p-2 rounded-lg relative cursor-pointer"
            >
              <ClipboardList className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-[#ba1a1a] text-white text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                {inquiryCount}
              </span>
            </button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-[#8cc6ff] transition-colors cursor-pointer"
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#1c6296] border-t border-[#1c6296]/20 mt-3 shadow-inner"
          >
            <div className="flex flex-col px-6 py-6 gap-4">
              <button
                onClick={() => handleNavClick('courses')}
                className="text-left py-2 font-display text-base font-semibold text-white/90 hover:text-white"
              >
                Our Courses
              </button>

              <button
                onClick={() => handleNavClick('about')}
                className="text-left py-2 font-display text-base font-semibold text-white/90 hover:text-white"
              >
                About Icon
              </button>
              <button
                onClick={() => handleNavClick('gallery')}
                className="text-left py-2 font-display text-base font-semibold text-white/90 hover:text-white"
              >
                Gallery & Life
              </button>
              <button
                onClick={() => handleNavClick('location')}
                className="text-left py-2 font-display text-base font-semibold text-white/90 hover:text-white"
              >
                Our Location
              </button>
              <button
                onClick={() => handleNavClick('location')}
                className="w-full mt-2 bg-[#d1a720] text-white py-3 rounded-lg font-bold text-center block"
              >
                Contact Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
