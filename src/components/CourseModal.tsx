'use client';

import { Course } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Clock, Users, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
  onEnquireNow: (courseTitle: string) => void;
}

export default function CourseModal({ course, onClose, onEnquireNow }: CourseModalProps) {
  if (!course) return null;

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
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-[#3abfb1]/20 z-10"
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-[#1c6296] to-[#006a61] px-6 py-6 text-white">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 transition-all hover:rotate-90 duration-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#d1a720]/20 text-[#ffe08f] font-sans font-extrabold text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full w-max mb-3">
              Specialized Batch Program
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold leading-tight">
              {course.title}
            </h3>
            <p className="text-white/80 font-sans text-sm md:text-base mt-1 italic">
              {course.subTitle}
            </p>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto max-h-[70vh] space-y-6">
            <div>
              <h4 className="font-display font-semibold text-[#1c6296] text-sm uppercase tracking-wider mb-2">
                Overview & Scope
              </h4>
              <p className="text-[#3c4947] text-sm md:text-base leading-relaxed font-sans">
                {course.description}
              </p>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex items-center gap-3 bg-[#f5f2ff] p-3 rounded-xl border border-[#e2e0fc]/60">
                <Calendar className="w-5 h-5 text-[#1c6296] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#3c4947] block font-semibold uppercase">Duration</span>
                  <span className="text-xs font-bold text-[#1a1a2e]">{course.duration}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#f5f2ff] p-3 rounded-xl border border-[#e2e0fc]/60">
                <Users className="w-5 h-5 text-[#006a61] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#3c4947] block font-semibold uppercase">Batch Sizing</span>
                  <span className="text-xs font-bold text-[#1a1a2e]">{course.batchSize}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[#f5f2ff] p-3 rounded-xl border border-[#e2e0fc]/60">
                <Clock className="w-5 h-5 text-[#d1a720] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#3c4947] block font-semibold uppercase">Session Timings</span>
                  <span className="text-xs font-bold text-[#1a1a2e]">{course.timings}</span>
                </div>
              </div>
            </div>

            {/* Subjects covered */}
            <div>
              <h4 className="font-display font-semibold text-[#1c6296] text-sm uppercase tracking-wider mb-2.5">
                Core Curriculum Subjects
              </h4>
              <div className="flex flex-wrap gap-2">
                {course.subjects.map((subject, idx) => (
                  <span
                    key={idx}
                    className="bg-[#efecff] text-[#1c6296] font-sans font-bold text-xs py-1.5 px-3.5 rounded-full border border-[#cbd5e1]/40"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h4 className="font-display font-semibold text-[#1c6296] text-sm uppercase tracking-wider mb-3">
                Key Value Deliverables
              </h4>
              <ul className="space-y-2.5">
                {course.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#3abfb1] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#1a1a2e] font-sans">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quality Standard */}
            <div className="flex items-center gap-3 bg-[#efecff]/40 p-4 rounded-xl border border-[#cee5ff]">
              <ShieldCheck className="w-8 h-8 text-[#006a61] shrink-0 animate-pulse" />
              <p className="text-xs font-sans text-[#3c4947] leading-relaxed">
                All coaching conforms strictly to the SCERT Kerala (State) guidelines, featuring rigorous evaluations and certified pedagogical patterns designed to secure A+ results.
              </p>
            </div>
          </div>

          {/* Footer actions */}
          <div className="bg-[#f5f2ff] px-6 py-4 flex flex-col md:flex-row gap-3 md:justify-between items-center border-t border-[#cee5ff]">
            <span className="text-xs text-[#3c4947] font-sans">
              Limited seats open for active enrollment loops.
            </span>
            <button
              onClick={() => {
                onEnquireNow(course.title);
                onClose();
              }}
              className="flex items-center gap-2 bg-[#d1a720] text-white font-bold text-sm px-6 py-3 rounded-xl hover:scale-[1.02] active:scale-95 hover:bg-[#d1a720]/95 transition-all cursor-pointer w-full md:w-auto justify-center"
            >
              <span>Instant Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
