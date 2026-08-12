import React from 'react';
import { Calendar, Phone, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { PRACTICE_INFO } from '../data/dentistData';
import { TicketCard } from './TicketCard';

interface CtaBannerProps {
  onOpenBookingModal: (visitType?: string) => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenBookingModal }) => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#E0A83E] text-[#1D2B39] relative overflow-hidden">
      {/* Decorative dashed border background overlay */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-8 flex flex-col gap-4 text-left">
            <div className="inline-flex items-center gap-2 bg-[#1D2B39] text-[#F7F3EC] px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider w-fit shadow-sm">
              <Clock className="w-3.5 h-3.5 text-[#E0A83E]" />
              <span>NEW PATIENTS WELCOME THIS WEEK</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-[#1D2B39]">
              Ready for a dentist who truly knows your name?
            </h2>

            <p className="text-base sm:text-lg text-[#1D2B39]/85 font-medium max-w-2xl leading-relaxed">
              Experience warm, unhurried solo dental care with Dr. Elena Vance. No crowded waiting rooms, no rotating associate doctors, no high-pressure sales.
            </p>

            {/* Quick Benefits Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-bold font-mono">
              <span className="bg-white/60 px-3 py-1.5 rounded-lg border border-[#1D2B39]/15 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#7C9A82]" />
                Same Dentist Every Visit
              </span>
              <span className="bg-white/60 px-3 py-1.5 rounded-lg border border-[#1D2B39]/15 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#7C9A82]" />
                All Major PPOs Accepted
              </span>
              <span className="bg-white/60 px-3 py-1.5 rounded-lg border border-[#1D2B39]/15 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#7C9A82]" />
                60-Min Comprehensive Exam
              </span>
            </div>
          </div>

          {/* Right Action Column */}
          <div className="lg:col-span-4 flex flex-col items-stretch sm:items-end gap-4">
            <button
              onClick={() => onOpenBookingModal('New Patient Welcome Visit')}
              className="w-full bg-[#1D2B39] hover:bg-[#2A3D50] text-[#F7F3EC] font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 group"
            >
              <Calendar className="w-5 h-5 text-[#E0A83E]" />
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4 text-[#E0A83E] group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={`tel:${PRACTICE_INFO.phoneClean}`}
              className="w-full bg-white hover:bg-white/90 text-[#1D2B39] font-bold text-base px-6 py-3.5 rounded-xl border border-[#1D2B39]/20 shadow-sm transition-all flex items-center justify-center gap-2 text-center"
            >
              <Phone className="w-4 h-4 text-[#7C9A82]" />
              <span>Or Call Direct: {PRACTICE_INFO.phone}</span>
            </a>

            <span className="text-xs font-mono text-[#1D2B39]/70 text-center sm:text-right">
              📍 {PRACTICE_INFO.address}
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
