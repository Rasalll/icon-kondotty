'use client';

import { useState, useEffect, useRef } from 'react';
import { Inquiry, Course } from '../types';
import { COURSES, GALLERY_ITEMS, INSTAGRAM_POSTS } from '../data';

// Import custom sections and modules
import Navbar from '../components/Navbar';
import CourseModal from '../components/CourseModal';
import Lightbox from '../components/Lightbox';
import ValuesModal from '../components/ValuesModal';
import ActiveInquiries from '../components/ActiveInquiries';

import {
  ArrowRight,
  School,
  Users,
  Brain,
  ClipboardCheck,
  PiggyBank,
  CheckCircle2,
  Phone,
  ArrowUpRight,
  MapPin,
  Mail,
  Instagram,
  Youtube,
  Facebook
} from 'lucide-react';
import { motion } from 'motion/react';

const HERO_IMAGES = [
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeCSbE64rRGvk52CSGmRb-rxGoTXBFUHqvtDCEvtpcrjK1nr8DWozJReMXyGz9Kgm7PIMhp9CKbWVtsah-JwOPlS9P26YfN5PZqgjlwm4KTATgFuKEZQFft_ZvXGOUcVY-hhMFZh8a8ObnLm3TyPiU4Fw6oU1FOLL0OX35ROfBuVO1qSmMmT9J2vV3_K10-xWe63L9Bathpe0ceyDrA86N_14phsPsBiQQq7klTRS1fBJN3PbF9wjUk0x2AGJekU_XgSjROCjKAveA',
    title: 'Icon Interactive Classroom',
    caption: 'Modern touch-enabled smartboards prioritizing conceptual clarity.'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaHM1po_rwl1A9y-_DFPb0qfccoRbEB9aV32wIjiEmMxZOjtrsK92-R7XfEkJ__yOJZ_wBDMfZyp4iT0XO9Et7NsKyqB75--c0J7KPlEWc5xt8AJGn3Zv_zLEGCWq7so-rfr9Ixy10bxqhUZkvX-mhDr65j9HKSM4CImzp8TEZmsiqrVNu9lJGitE9U-3OSgNzn8GLZ-JjuMVRbtA0Dh597su3kcnHCdO3exAc3EYK7VXIJ8hJFmpJv2pJI_xVbGDdrkP2MjKLH-FK',
    title: 'Spectacular Board Results',
    caption: 'Celebrating high A+ grades with outstanding score accomplishments across Trivandrum.'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDThdk7Hf-JiX6297vS9X5fX9z6igPy9_jzoppb7E4TvP4BTiirZvqePSor2EwdpYBPGBYgaccd5XQNTyyvRUuHKbaFlVQrd_z_HonypPM3sa3A0dkxzMyuMTS7QohAkpoci5SOB9iVE2RTpS9RN5HgD_FrYrwk7sqFrB0rML-tKqwAlfAbhT3NOVhZM_4db0rsPymzQ94kY_2mcLFL0cJumNuk2L5pHA688k1kTSTUbW3nXKPR2VCfnztfIvRzT6vi6j2cOEGWY8eC',
    title: 'Premium Virtual Labs',
    caption: 'Hands-on project workspaces mapping scientific algorithms.'
  },
  {
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVdX8jy9AvXOOmHKnZJ1MlnHrIkW2pok8xx65YMB1CclckYz_Pv_sr01j5n8NHop0v3fbmmdmAIxZefEIKtSxHz8_QJP4F9bJ4rb5jfilMn4Yj47uYE6eSow5VXrdGAAD4SYBBifO2-9pXW7avw-XuRvjBYISTobfTWLvi51zaFAS_yFti3yAStRiUYAS9ad2F5HyeTtRHAw_LlH3Bd4MPD01GVqbap0qmtJQ5NvZge84s8HYwleyThFjtRHv4IuKRovSb350Z2bJy',
    title: 'Focused Peer Workspaces',
    caption: 'Quiet, modern libraries for collaborative learning circles.'
  }
];

const INSTAGRAM_POSTS_DATA = [
  "https://www.instagram.com/reel/DX6yvXnuHbI/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  "https://www.instagram.com/reel/DYEUdmNy0y1/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DXy7Al_D67O/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  "https://www.instagram.com/p/DZEzQuPSLak/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
  "https://www.instagram.com/reel/DXHkSHNSh-q/?igsh=Z21zemdrY2k1OG8=",
  "https://www.instagram.com/reel/DVQDzoiEori/?igsh=MXBoaGV0Z2prc3pmZg==",
  "https://www.instagram.com/reel/DVCvBRyEuFv/?igsh=emRpOHc5NzhkNjh0",
  "https://www.instagram.com/reel/DUx9059EiQp/?igsh=MjIxaXR1MHd2bDgz"
];

export default function Home() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [inquiriesDrawerOpen, setInquiriesDrawerOpen] = useState(false);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<Course | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);
  const [valuesModalOpen, setValuesModalOpen] = useState(false);
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let animationId: number;
    let lastTime = performance.now();
    const speed = 0.03; // speed of scrolling

    const scroll = (time: number) => {
      if (!isHovered) {
        const elapsed = time - lastTime;
        container.scrollLeft += speed * elapsed;

        // Loop back when reaching the end
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth - 1) {
          container.scrollLeft = 0;
        }
      }
      lastTime = time;
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isHovered]);

  // Auto-advance loop for photo stack
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Initialize inquiries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('icon_tuition_inquiries');
    if (saved) {
      try {
        setInquiries(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved inquiries', e);
      }
    }
  }, []);

  const handleAddInquiry = (inq: Inquiry) => {
    const updated = [inq, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('icon_tuition_inquiries', JSON.stringify(updated));

    // Show a helpful trace in console
    console.log('Successfully recorded admissions inquiry', inq);
  };

  const handleDeleteInquiry = (id: string) => {
    const filtered = inquiries.filter((inq) => inq.id !== id);
    setInquiries(filtered);
    localStorage.setItem('icon_tuition_inquiries', JSON.stringify(filtered));
  };

  const handleEnquireTrigger = () => {
    const element = document.getElementById('location');
    if (element) {
      const offset = 80;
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
    <div className="min-h-screen bg-background text-[#1a1a2e] font-sans overflow-x-hidden selection:bg-[#cee5ff]">
      {/* 1. Navbar */}
      <Navbar
        onShowInquiries={() => setInquiriesDrawerOpen(true)}
        inquiryCount={inquiries.length}
      />

      {/* 2. Hero Section */}
      <section
        id="hero"
        className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-[#3abfb1] via-[#006a61] to-[#1c6296] text-white overflow-hidden"
      >
        {/* Abstract background blobs for elegant framing */}
        <div className="absolute inset-0 opacity-15 overflow-hidden">
          <div className="absolute top-1/4 -left-12 w-96 h-96 bg-white rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-12 w-96 h-96 bg-[#ffe08f] rounded-full blur-[140px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-left"
          >
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white tracking-tight">
              The Leading Tuition <br />
              Center in <span className="text-[#ffe08f]">Kondotty</span>
            </h1>
            <p className="text-white/90 font-sans text-base md:text-lg max-w-xl leading-relaxed">
              Most trusted academic coaching center near Kondotty town, Malappuram. Focusing exclusively on standard 9th and 10th SCERT Kerala (State) syllabus tuition in both English Medium and Malayalam Medium batches.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => {
                  const el = document.getElementById('location');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#d1a720] hover:bg-[#d1a720]/95 text-white px-8 py-4 rounded-xl font-bold text-base md:text-lg hover:scale-105 transition-transform shadow-lg cursor-pointer"
              >
                Apply Now
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('courses');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border-2 border-white/80 hover:border-white text-white bg-white/5 hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-base md:text-lg transition-all cursor-pointer"
              >
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Right Column Image Container (Layered Interactive Stack) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex flex-col items-center justify-center h-[420px] md:h-[580px] w-full max-w-xl mx-auto pt-10 pr-14 pl-4 pb-4 select-none cursor-pointer"
          >
            <div className="relative w-full h-[90%] flex items-center justify-center">
              {HERO_IMAGES.map((img, idx) => {
                const order = (idx - activeHeroIndex + HERO_IMAGES.length) % HERO_IMAGES.length;
                const rot = order === 0 ? 1 : order === 1 ? -4 : order === 2 ? 5 : -7;
                const transX = order === 0 ? 0 : order === 1 ? 20 : order === 2 ? 40 : 60;
                const transY = order === 0 ? 0 : order === 1 ? -12 : order === 2 ? -24 : -36;
                const scale = order === 0 ? 1 : order === 1 ? 0.94 : order === 2 ? 0.88 : 0.82;
                const opacity = order === 0 ? 1 : order === 1 ? 0.95 : order === 2 ? 0.88 : 0.3;
                const zIndex = 40 - order * 10;

                return (
                  <motion.div
                    key={idx}
                    style={{ zIndex, originX: 0.5, originY: 0.5 }}
                    animate={{
                      x: transX,
                      y: transY,
                      rotate: rot,
                      scale: scale,
                      opacity: opacity,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    onClick={() => setActiveHeroIndex((idx + 1) % HERO_IMAGES.length)}
                    className="absolute w-[90%] md:w-[94%] h-[90%] md:h-[95%] rounded-2xl bg-white p-0.5 md:p-1 shadow-2xl border border-white/40 group select-none active:scale-95"
                  >
                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-100">
                      <img
                        src={img.url}
                        alt={img.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-2 relative z-50">
              {HERO_IMAGES.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHeroIndex(i);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeHeroIndex === i 
                      ? 'bg-[#ffe08f] scale-125 shadow-sm w-6' 
                      : 'bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Show image ${i + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Our Specialized Courses */}
      <section id="courses" className="py-20 md:py-28 bg-[#f0f5fa] border-b border-slate-100 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="text-center mb-12 space-y-3">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#1c6296]">
              Our Specialized Courses
            </h2>
            <div className="w-20 h-1.5 bg-[#d1a720] mx-auto rounded-full" />
            <p className="text-[#3c4947] text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              Rigorous, goal-centric coaching designed to strengthen curriculum basics and secure maximum academic outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {COURSES.map((course, idx) => {
              const IconComp = idx === 0 ? School : Brain;
              const accentBg = idx === 0 ? 'bg-[#98cbff]/20' : 'bg-[#7bf7e7]/15';

              return (
                <motion.div
                  key={course.id}
                  whileHover={{ y: -5 }}
                  className="bg-white border-t-4 border-[#3abfb1] hover:border-[#d1a720] p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl ${accentBg} flex items-center justify-center text-[#1c6296] group-hover:scale-110 transition-transform duration-200 mb-5`}>
                      <IconComp className="w-6 h-6 text-[#1c6296]" />
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#1c6296] mb-2.5">
                      {course.title}
                    </h3>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest block mb-4">
                      {course.duration} Batch
                    </p>
                    <p className="text-[#3c4947] text-sm md:text-base leading-relaxed font-sans mb-6">
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <button
                       onClick={() => setSelectedCourseForModal(course)}
                      className="text-xs font-bold font-display uppercase tracking-wider text-[#1c6296] group-hover:text-[#006a61] transition-colors cursor-pointer"
                    >
                      Learn Details
                    </button>
                    <button
                      onClick={() => setSelectedCourseForModal(course)}
                      className="text-[#1c6296] group-hover:translate-x-1.5 transition-transform duration-200 cursor-pointer"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section id="why-choose" className="py-20 bg-gradient-to-b from-[#faf6eb] to-[#fdfbf7] border-b border-orange-50">
        <div className="max-w-7xl mx-auto px-4 md:px-10 text-center">
          <div className="mb-12 space-y-3">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#1c6296]">
              Why Choose Icon?
            </h2>
            <div className="w-24 h-1 bg-[#d1a720] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-[#cee5ff] text-[#1c6296] rounded-full flex items-center justify-center mx-auto mb-4 font-semibold text-2xl">
                <Users className="w-6 h-6 text-[#1c6296]" />
              </div>
              <h4 className="font-display font-bold text-sm md:text-base text-[#1c6296] mb-1.5">
                Experienced Teachers
              </h4>
              <p className="text-xs text-[#3c4947] leading-relaxed font-sans">
                Subject experts with 10+ years of high-yield coaching excellence.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-[#7bf7e7]/30 text-[#006a61] rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-6 h-6 text-[#006a61]" />
              </div>
              <h4 className="font-display font-bold text-sm md:text-base text-[#1c6296] mb-1.5">
                Personal Attention
              </h4>
              <p className="text-xs text-[#3c4947] leading-relaxed font-sans">
                Small, structured batch sizes ensuring customized tracking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-[#efecff] text-[#1c6296] rounded-full flex items-center justify-center mx-auto mb-4">
                <ClipboardCheck className="w-6 h-6 text-[#1c6296]" />
              </div>
              <h4 className="font-display font-bold text-sm md:text-base text-[#1c6296] mb-1.5">
                Regular Tests
              </h4>
              <p className="text-xs text-[#3c4947] leading-relaxed font-sans">
                Weekly evaluations, previous keys reviews & mock state board drafts.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-[#ffe08f]/30 text-[#d1a720] rounded-full flex items-center justify-center mx-auto mb-4">
                <PiggyBank className="w-6 h-6 text-[#d1a720]" />
              </div>
              <h4 className="font-display font-bold text-sm md:text-base text-[#1c6296] mb-1.5">
                Affordable Fees
              </h4>
              <p className="text-xs text-[#3c4947] leading-relaxed font-sans">
                Elite education templates accessible via friendly installments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. About Section */}
      <section id="about" className="py-20 md:py-28 bg-white scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative justify-center flex"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100 w-full aspect-video h-[380px]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRwrwmP7AWdTuZhLDE6RvOmtpkBux3LWsRmOhHjGzb5ceBVJT0TE6ceol6cQLMi6K_bbVP9uz1-1ylbOiHtPc7AXMOAPsmSy_vuDPuX1-ivfogQ8uzu96U8VZos4Ud3HUnaHWsDytLLl_81piJN7_WWicUHX7rfjGir7S84Q9jpKyBX40viGQ4Ep601_-XrpS3Ei4pmZ1ljP9EQTLvPI1_HqXUwWMONed6A7QUEk0MMu1sAasF_EOH5_6eApiOxeLdeHKPzrh6iDNm"
                alt="Well-lit science classroom atmosphere at Icon Tuition Center"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1c6296]/30 via-transparent to-[#3abfb1]/10 pointer-events-none" />
            </div>
          </motion.div>

          <div className="space-y-6 text-left">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#1c6296] leading-tight">
              Shaping Tomorrow's <br />
              Leaders Today
            </h2>
            <p className="text-[#3c4947] text-sm md:text-base leading-relaxed font-sans">
              Icon Tuition Center was established with a single vision: to bridge the gap between classroom teaching layouts and individual student needs through innovative, highly organized pedagogy.
            </p>

            <ul className="space-y-4 font-sans text-[#1a1a2e]">
              <li className="flex items-center gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#3abfb1] shrink-0" />
                <span className="font-bold text-sm md:text-base">Student-Centric Methodology</span>
              </li>
              <li className="flex items-center gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#3abfb1] shrink-0" />
                <span className="font-bold text-sm md:text-base">Holistic Performance Tracking</span>
              </li>
              <li className="flex items-center gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#3abfb1] shrink-0" />
                <span className="font-bold text-sm md:text-base">Digital-Integrated Classrooms</span>
              </li>
            </ul>

            <button
              onClick={() => setValuesModalOpen(true)}
              className="bg-[#d1a720] hover:bg-[#d1a720]/95 text-white font-bold text-sm md:text-base px-8 py-3.5 rounded-xl hover:scale-[1.01] active:scale-95 shadow-lg transition-transform cursor-pointer"
            >
              Discover Our Values
            </button>
          </div>
        </div>
      </section>

      {/* 8. Gallery - Life at Icon (Instagram Feed style) */}
      <section id="gallery" className="py-20 bg-[#edf5f7] border-t border-b border-gray-100 scroll-mt-10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 px-4 md:px-10 space-y-3">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#1c6296]">
              Life at Icon Center
            </h2>
            <p className="text-[#006a61] text-xs md:text-sm uppercase tracking-widest font-extrabold">
              Follow Us On Instagram • @iconkondotty
            </p>
            <div className="w-20 h-1.5 bg-[#d1a720] mx-auto rounded-full" />
          </div>

          <style>{`
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .hide-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>

          <div 
            ref={scrollContainerRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
            className="flex overflow-x-auto gap-6 px-6 py-6 w-full hide-scrollbar select-none snap-x snap-proximity"
          >
            {INSTAGRAM_POSTS_DATA.map((postUrl, idx) => {
              let embedUrl = postUrl;
              try {
                const cleanUrl = postUrl.split('?')[0];
                embedUrl = cleanUrl.endsWith('/') ? `${cleanUrl}embed` : `${cleanUrl}/embed`;
              } catch (e) {
                // Fallback
              }
              
              return (
                <div 
                  key={idx} 
                  className="bg-white p-3 rounded-2xl shadow-md border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex justify-center w-[328px] shrink-0 snap-center"
                >
                  <iframe
                    src={embedUrl}
                    className="w-full h-[480px] rounded-xl border-0"
                    scrolling="no"
                    allowTransparency={true}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    title={`Instagram embed ${idx + 1}`}
                  ></iframe>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Our Location & Directions */}
      <section id="location" className="py-20 md:py-28 bg-[#f5f8fc] border-t border-b border-slate-100 scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="text-center mb-16 space-y-3">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#1c6296]">
              Visit Our Center
            </h2>
            <p className="text-[#006a61] text-sm uppercase tracking-widest font-extrabold">
              Conveniently Located Near Kondotty Town
            </p>
            <div className="w-20 h-1.5 bg-[#d1a720] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
            {/* Information Card */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1c6296]/10 flex items-center justify-center text-[#1c6296] shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold font-display text-[#1c1c2e]">Our Location</h4>
                    <p className="text-[#3c4947] text-sm leading-relaxed mt-1">
                      Icon Tuition Center,<br />
                      Kondotty, Malappuram,<br />
                      Kerala - 673638
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#006a61]/10 flex items-center justify-center text-[#006a61] shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold font-display text-[#1c1c2e]">Contact Hotlines</h4>
                    <div className="text-[#3c4947] text-sm leading-relaxed mt-1 space-y-2">
                      <div>
                        <p className="font-bold text-[#1c1c2e]">+91 79075 06169</p>
                        <span className="text-[10px] text-[#006a61] bg-[#7bf7e7]/30 px-2 py-0.5 rounded-full font-bold">Calls & WhatsApp</span>
                      </div>
                      <div>
                        <p className="font-bold text-[#1c1c2e]">+91 62384 86769</p>
                        <span className="text-[10px] text-[#1c6296] bg-[#1c6296]/15 px-2 py-0.5 rounded-full font-bold">Direct Office Line</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#d1a720]/10 flex items-center justify-center text-[#d1a720] shrink-0">
                    <School className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold font-display text-[#1c1c2e]">Expert Batches Offered</h4>
                    <p className="text-[#3c4947] text-sm leading-relaxed mt-1">
                      Offering dedicated <strong className="text-[#1c6296]">9th & 10th Standard (SSLC)</strong> tuition for both <strong className="text-[#006a61]">English Medium</strong> and <strong className="text-[#006a61]">Malayalam Medium</strong> students.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href="https://www.google.com/maps/dir/Morayur,+Kerala+673642/icon+Kondotty,+4XX6%2BH3G,+Kondotty,+Kerala+673638/@11.1473097,75.9596492,17.8z/data=!4m13!4m12!1m5!1m1!1s0x3ba6493cfefdebfd:0xaf5f77b13f1ffa0f!2m2!1d76.0188816!2d11.1341095!1m5!1m1!1s0x3ba64f002d589b25:0xf1f22a052491d31d!2m2!1d75.960225!2d11.1489564"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#d1a720] hover:bg-[#d1a720]/95 text-white py-4 rounded-xl font-bold transition-all hover:scale-[1.01] shadow-md hover:shadow-lg text-center"
                >
                  <span>Get Directions on Google Maps</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Embed Map Card */}
            <div className="lg:col-span-7 h-[400px] lg:h-auto min-h-[350px] rounded-2xl overflow-hidden shadow-sm border border-gray-100 bg-white p-2">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.484218320499!2d75.9580363751761!3d11.148956388981655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64f002d589b25%3A0xf1f22a052491d31d!2sIcon%20Tuition%20Center%20Kondotty!5e0!3m2!1sen!2sin!4v1717580000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full rounded-xl"
                title="Google Maps Location for Icon Center"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="bg-[#1a1a2e] text-white pt-20 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-12 text-left mb-16">
          <div className="md:col-span-2 space-y-5">
            <div className="flex items-center">
              <img 
                src="/images/main-icon-removebg-preview.png" 
                alt="Icon Tuition Center" 
                className="h-12 md:h-14 object-contain" 
              />
            </div>
            <p className="text-white/70 font-sans text-sm md:text-base max-w-sm leading-relaxed">
              Empowering senior secondary students through modular explanation formats, regular visual evaluation frameworks, and high-quality coaching templates since 2010.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all text-white/80 hover:text-[#d1a720]"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all text-white/80 hover:text-[#3abfb1]"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all text-white/80 hover:text-[#ba1a1a]"
                aria-label="Youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h5 className="font-display font-medium text-[#ffe08f] uppercase text-xs tracking-widest mb-6">
              Quick Navigation
            </h5>
            <ul className="space-y-3.5 text-sm text-white/70 font-sans font-semibold">
              <li>
                <a href="#courses" className="hover:text-white transition-colors">Strategic Courses</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Center</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Life at Icon</a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">Our Location</a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-display font-medium text-[#ffe08f] uppercase text-xs tracking-widest mb-2">
              Contact Center
            </h5>
            <ul className="space-y-3.5 text-sm text-white/70 font-sans">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-[#3abfb1] shrink-0 mt-0.5" />
                <span className="leading-relaxed">Kondotty, Malappuram, Kerala 673638 (near Kondotty town)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4.5 h-4.5 text-[#3abfb1] shrink-0" />
                <span>iconkondotty@gmail.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4.5 h-4.5 text-[#3abfb1] shrink-0" />
                <span className="font-bold leading-tight flex flex-col">
                  <span>+91 79075 06169</span>
                  <span>+91 62384 86769</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-10 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/50 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Icon Tuition Center. All rights reserved.</p>
          <div className="flex gap-6 font-semibold">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </footer>

      {/* Floating Modal Overlay Assemblies */}
      <ActiveInquiries
        isOpen={inquiriesDrawerOpen}
        onClose={() => setInquiriesDrawerOpen(false)}
        inquiries={inquiries}
        onDelete={handleDeleteInquiry}
      />

      <CourseModal
        course={selectedCourseForModal}
        onClose={() => setSelectedCourseForModal(null)}
        onEnquireNow={handleEnquireTrigger}
      />

      <ValuesModal
        isOpen={valuesModalOpen}
        onClose={() => setValuesModalOpen(false)}
      />

      <Lightbox
        items={GALLERY_ITEMS}
        activeIndex={activeGalleryIndex}
        onClose={() => setActiveGalleryIndex(null)}
        onNavigate={(idx) => setActiveGalleryIndex(idx)}
      />
    </div>
  );
}
