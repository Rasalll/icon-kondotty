'use client';

import { Inquiry } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Phone, CheckCircle, Clock, Trash2, Award, ArrowUpRight } from 'lucide-react';

interface ActiveInquiriesProps {
  isOpen: boolean;
  onClose: () => void;
  inquiries: Inquiry[];
  onDelete: (id: string) => void;
}

export default function ActiveInquiries({ isOpen, onClose, inquiries, onDelete }: ActiveInquiriesProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop layout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Side panel */}
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-[#1c6296] text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#ffe08f]" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg leading-tight">My Active Inquiries</h3>
                  <p className="text-[10px] text-white/70 uppercase font-semibold">Track Admission Stages</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white p-1 hover:bg-white/10 rounded-lg transition-transform cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {inquiries.length === 0 ? (
                <div className="text-center py-20 px-4 space-y-4">
                  <div className="w-16 h-16 bg-[#efecff] rounded-full flex items-center justify-center mx-auto text-[#1c6296]">
                    <Clock className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-[#1a1a2e]">No Inquiries Found</h4>
                    <p className="text-xs text-gray-500 max-w-xs mx-auto mt-1 leading-relaxed">
                      You haven't submitted any inquiry yet. Use the intake form below to book your counseling slot!
                    </p>
                  </div>
                </div>
              ) : (
                inquiries.map((inq) => {
                  // Style based on status
                  const statusColors = {
                    Pending: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: Clock },
                    Contacted: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', icon: Phone },
                    Reviewing: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: User },
                    Enrolled: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: CheckCircle }
                  }[inq.status];

                  const StatusIcon = statusColors.icon;

                  return (
                    <div
                      key={inq.id}
                      className="bg-white border rounded-xl shadow-sm border-gray-100 hover:shadow-md transition-all p-5 relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#1c6296] to-[#006a61]" />

                      <div className="flex justify-between items-start mb-2.5">
                        <span className="font-display font-bold text-[#1c6296] text-base">
                          {inq.fullName}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${statusColors.bg} ${statusColors.text} ${statusColors.border}`}
                          >
                            <StatusIcon className="w-3 h-3 shrink-0" />
                            <span>{inq.status}</span>
                          </span>
                          <button
                            onClick={() => onDelete(inq.id)}
                            className="text-gray-400 hover:text-[#ba1a1a] p-1 rounded transition-colors cursor-pointer"
                            title="Delete record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-xs text-gray-600 font-sans mt-3">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-500 w-24 shrink-0">Selected Course:</span>
                          <span className="font-bold text-[#1a1a2e] bg-[#f5f2ff] px-2 py-0.5 rounded border border-[#e2e0fc]/60">
                            {inq.course}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-500 w-24 shrink-0">Mobile Contact:</span>
                          <span className="text-[#1a1a2e]">{inq.mobileNumber}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-semibold text-gray-500 w-24 shrink-0">My Goals:</span>
                          <span className="text-[#3c4947] italic">"{inq.goals}"</span>
                        </div>
                        <div className="flex items-center gap-2 pt-2 border-t border-gray-100 mt-2 text-[10px] text-gray-400">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Submitted on {new Date(inq.submittedAt).toLocaleDateString()} at {new Date(inq.submittedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>

                      {/* Status Roadmap */}
                      <div className="mt-4 pt-3.5 border-t border-gray-100">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Track Map</p>
                        <div className="grid grid-cols-4 gap-1 text-center text-[9px] font-semibold text-gray-400">
                          <div className={`p-1 rounded ${inq.status === 'Pending' || inq.status === 'Contacted' || inq.status === 'Reviewing' || inq.status === 'Enrolled' ? 'bg-amber-100 text-amber-800 font-bold' : ''}`}>1. Intake</div>
                          <div className={`p-1 rounded ${inq.status === 'Contacted' || inq.status === 'Reviewing' || inq.status === 'Enrolled' ? 'bg-indigo-100 text-indigo-800 font-bold' : ''}`}>2. Callback</div>
                          <div className={`p-1 rounded ${inq.status === 'Reviewing' || inq.status === 'Enrolled' ? 'bg-blue-100 text-blue-800 font-bold' : ''}`}>3. Interview</div>
                          <div className={`p-1 rounded ${inq.status === 'Enrolled' ? 'bg-emerald-100 text-emerald-800 font-bold' : ''}`}>4. Join</div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Sticky Actions */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 shrink-0">
              <div className="bg-white/80 rounded-xl p-3 border border-gray-200/60 text-xs text-gray-500 leading-relaxed font-sans flex items-start gap-2.5">
                <Clock className="w-5 h-5 text-[#d1a720] shrink-0 mt-0.5" />
                <p>
                  Counselors evaluate submissions within 2 business hours. If you need urgent callbacks, please dial direct hotline <strong>1800 123 4567</strong>.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
